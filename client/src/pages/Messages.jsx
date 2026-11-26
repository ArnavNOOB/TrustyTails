import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Send, MessageSquare, Search, User, Check, CheckCheck,
  Circle, ShieldCheck, Clock, AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import api from '../services/api';

const Messages = () => {
  const { user } = useAuth();
  const { socket, isUserOnline, clearChatAlert } = useSocket();
  const location = useLocation();

  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [loadingConversations, setLoadingConversations] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [typingUser, setTypingUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  // Clear unread badge when viewing messages page
  useEffect(() => {
    clearChatAlert();
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, typingUser]);

  // Load user's conversations
  const fetchConversations = async (autoSelectId = null) => {
    try {
      const res = await api.get('/conversations');
      if (res.data.success) {
        setConversations(res.data.data);

        // If autoSelectId is provided or passed via navigation state
        const targetId = autoSelectId || location.state?.selectedConversationId;
        if (targetId) {
          const match = res.data.data.find((c) => c._id === targetId);
          if (match) setSelectedConversation(match);
        } else if (location.state?.recipientId) {
          // If recipientId passed, create/find conversation with that user
          handleStartWithRecipient(location.state.recipientId);
        } else if (res.data.data.length > 0 && !selectedConversation) {
          setSelectedConversation(res.data.data[0]);
        }
      }
    } catch (err) {
      console.error('Failed to load conversations:', err);
    } finally {
      setLoadingConversations(false);
    }
  };

  const handleStartWithRecipient = async (recipientId) => {
    try {
      const res = await api.post('/conversations', { recipientId });
      if (res.data.success) {
        const conv = res.data.data;
        setSelectedConversation(conv);
        setConversations((prev) => {
          if (!prev.some((c) => c._id === conv._id)) {
            return [conv, ...prev];
          }
          return prev;
        });
      }
    } catch (err) {
      console.error('Failed to get/create conversation:', err);
    }
  };

  useEffect(() => {
    fetchConversations();
  }, []);

  // Fetch messages when selectedConversation changes
  useEffect(() => {
    if (!selectedConversation) return;

    const fetchMessages = async () => {
      setLoadingMessages(true);
      try {
        const res = await api.get(`/messages/${selectedConversation._id}`);
        if (res.data.success) {
          setMessages(res.data.data);
          // Mark as read in local conversation list
          setConversations((prev) =>
            prev.map((c) =>
              c._id === selectedConversation._id ? { ...c, unreadCount: 0 } : c
            )
          );
        }
      } catch (err) {
        console.error('Failed to load messages:', err);
      } finally {
        setLoadingMessages(false);
      }
    };

    fetchMessages();

    // Join room on Socket.io
    if (socket) {
      socket.emit('join_conversation', selectedConversation._id);
    }

    return () => {
      if (socket) {
        socket.emit('leave_conversation', selectedConversation._id);
      }
    };
  }, [selectedConversation?._id, socket]);

  // Socket listener for new messages & typing
  useEffect(() => {
    if (!socket) return;

    const handleReceiveMessage = (msg) => {
      if (selectedConversation && msg.conversationId === selectedConversation._id) {
        setMessages((prev) => [...prev, msg]);
        // Update last message in conversation list
        setConversations((prev) =>
          prev.map((c) =>
            c._id === msg.conversationId
              ? {
                  ...c,
                  lastMessageText: msg.content,
                  lastMessageAt: msg.createdAt
                }
              : c
          )
        );
      }
    };

    const handleUserTyping = ({ userId, userName, isTyping }) => {
      if (userId !== user?._id) {
        setTypingUser(isTyping ? userName : null);
      }
    };

    socket.on('receive_message', handleReceiveMessage);
    socket.on('user_typing', handleUserTyping);

    return () => {
      socket.off('receive_message', handleReceiveMessage);
      socket.off('user_typing', handleUserTyping);
    };
  }, [socket, selectedConversation, user?._id]);

  // Handle typing indicator
  const handleInputChange = (e) => {
    setInputText(e.target.value);

    if (socket && selectedConversation) {
      socket.emit('typing', {
        conversationId: selectedConversation._id,
        isTyping: true
      });

      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => {
        socket.emit('typing', {
          conversationId: selectedConversation._id,
          isTyping: false
        });
      }, 1500);
    }
  };

  // Send message
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || !selectedConversation) return;

    const messageContent = inputText.trim();
    setInputText('');

    if (socket && socket.connected) {
      socket.emit('send_message', {
        conversationId: selectedConversation._id,
        content: messageContent
      });
    } else {
      // HTTP fallback
      try {
        const res = await api.post('/messages', {
          conversationId: selectedConversation._id,
          content: messageContent
        });
        if (res.data.success) {
          setMessages((prev) => [...prev, res.data.data]);
        }
      } catch (err) {
        console.error('Failed to send message via HTTP:', err);
      }
    }
  };

  const filteredConversations = conversations.filter((c) => {
    const name = c.otherParticipant?.name || '';
    return name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const other = selectedConversation?.otherParticipant;
  const isOtherOnline = other?._id && isUserOnline(other._id);

  return (
    <div className="page-wrapper" style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div
        className="container"
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          paddingBottom: '24px'
        }}
      >
        <div
          className="card"
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: '320px 1fr',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            margin: '20px 0',
            boxShadow: 'var(--shadow-md)',
            border: '1px solid var(--border-color)',
            minHeight: '600px'
          }}
        >
          {/* LEFT SIDEBAR: Conversations List */}
          <div
            style={{
              borderRight: '1px solid var(--border-color)',
              display: 'flex',
              flexDirection: 'column',
              backgroundColor: '#FFFFFF'
            }}
          >
            {/* Header / Search */}
            <div style={{ padding: '20px 16px', borderBottom: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--secondary)' }}>
                  Messages
                </h2>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  {conversations.length} Active
                </div>
              </div>

              <div style={{ position: 'relative' }}>
                <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '10px' }} />
                <input
                  type="text"
                  placeholder="Search chats..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px 8px 34px',
                    borderRadius: 'var(--radius-full)',
                    border: '1px solid var(--border-color)',
                    fontSize: '0.85rem',
                    outline: 'none',
                    backgroundColor: 'var(--background)'
                  }}
                />
              </div>
            </div>

            {/* Conversation list items */}
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {loadingConversations ? (
                <div style={{ textAlign: 'center', padding: '30px 10px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  Loading chats...
                </div>
              ) : filteredConversations.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 16px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  <MessageSquare size={32} color="var(--border-color)" style={{ margin: '0 auto 10px auto' }} />
                  No conversations yet. Connect with a caretaker or client!
                </div>
              ) : (
                filteredConversations.map((conv) => {
                  const isSelected = selectedConversation?._id === conv._id;
                  const participant = conv.otherParticipant;
                  const isOnline = participant?._id && isUserOnline(participant._id);

                  return (
                    <div
                      key={conv._id}
                      onClick={() => setSelectedConversation(conv)}
                      style={{
                        padding: '14px 16px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        cursor: 'pointer',
                        borderBottom: '1px solid #F6EFE9',
                        backgroundColor: isSelected ? 'var(--primary-light)' : '#FFFFFF',
                        transition: 'background-color 0.15s'
                      }}
                    >
                      {/* Avatar with online dot */}
                      <div style={{ position: 'relative' }}>
                        <img
                          src={participant?.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}
                          alt={participant?.name || 'User'}
                          style={{ width: '46px', height: '46px', borderRadius: '50%', objectFit: 'cover' }}
                        />
                        {isOnline && (
                          <span
                            style={{
                              position: 'absolute',
                              bottom: 0,
                              right: 0,
                              width: '12px',
                              height: '12px',
                              borderRadius: '50%',
                              backgroundColor: '#10B981',
                              border: '2px solid white'
                            }}
                            title="Online"
                          />
                        )}
                      </div>

                      {/* Content */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                          <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--secondary)' }}>
                            {participant?.name || 'User'}
                          </span>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                            {new Date(conv.lastMessageAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '3px' }}>
                          <span
                            style={{
                              fontSize: '0.8rem',
                              color: conv.unreadCount > 0 ? 'var(--text-main)' : 'var(--text-muted)',
                              fontWeight: conv.unreadCount > 0 ? 700 : 400,
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                              maxWidth: '170px'
                            }}
                          >
                            {conv.lastMessageText || 'Chat started'}
                          </span>

                          {conv.unreadCount > 0 && (
                            <span
                              style={{
                                backgroundColor: 'var(--primary)',
                                color: '#FFFFFF',
                                fontSize: '0.65rem',
                                fontWeight: 700,
                                borderRadius: '50%',
                                minWidth: '18px',
                                height: '18px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '2px'
                              }}
                            >
                              {conv.unreadCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* RIGHT CHAT WINDOW */}
          <div style={{ display: 'flex', flexDirection: 'column', backgroundColor: 'var(--background)' }}>
            {selectedConversation ? (
              <>
                {/* Chat Top Header */}
                <div
                  style={{
                    padding: '16px 24px',
                    borderBottom: '1px solid var(--border-color)',
                    backgroundColor: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div style={{ position: 'relative' }}>
                      <img
                        src={other?.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}
                        alt={other?.name}
                        style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover' }}
                      />
                      {isOtherOnline && (
                        <span
                          style={{
                            position: 'absolute',
                            bottom: 0,
                            right: 0,
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            backgroundColor: '#10B981',
                            border: '2px solid white'
                          }}
                        />
                      )}
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--secondary)' }}>
                          {other?.name}
                        </span>
                        <span className="badge badge-accepted" style={{ fontSize: '0.7rem', textTransform: 'capitalize' }}>
                          {other?.role === 'caretaker' ? 'Pet Caretaker' : 'Pet Owner'}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.78rem', color: isOtherOnline ? '#10B981' : 'var(--text-muted)' }}>
                        {isOtherOnline ? 'Active now' : other?.location || 'Verified Member'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Messages Body */}
                <div
                  style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                  }}
                >
                  {loadingMessages ? (
                    <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                      Loading conversation history...
                    </div>
                  ) : messages.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
                      <MessageSquare size={44} color="var(--border-color)" style={{ margin: '0 auto 12px auto' }} />
                      <p style={{ fontWeight: 600 }}>Start your conversation with {other?.name}!</p>
                      <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>
                        Discuss pet care instructions, pickup/drop-off logistics, and schedules.
                      </p>
                    </div>
                  ) : (
                    messages.map((msg, index) => {
                      const isSender = (msg.senderId?._id || msg.senderId) === user?._id;

                      return (
                        <div
                          key={msg._id || index}
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: isSender ? 'flex-end' : 'flex-start'
                          }}
                        >
                          <div
                            style={{
                              maxWidth: '70%',
                              padding: '12px 16px',
                              borderRadius: isSender
                                ? '18px 18px 4px 18px'
                                : '18px 18px 18px 4px',
                              backgroundColor: isSender ? 'var(--primary)' : '#FFFFFF',
                              color: isSender ? '#FFFFFF' : 'var(--text-main)',
                              boxShadow: 'var(--shadow-sm)',
                              border: isSender ? 'none' : '1px solid var(--border-color)',
                              fontSize: '0.92rem',
                              lineHeight: '1.45',
                              wordBreak: 'break-word'
                            }}
                          >
                            {msg.content}
                          </div>
                          <div
                            style={{
                              fontSize: '0.7rem',
                              color: 'var(--text-muted)',
                              marginTop: '4px',
                              padding: '0 4px',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                          >
                            <span>
                              {new Date(msg.createdAt).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </span>
                            {isSender && (
                              <span>
                                {msg.readStatus ? (
                                  <CheckCheck size={12} color="var(--primary)" />
                                ) : (
                                  <Check size={12} color="var(--text-muted)" />
                                )}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}

                  {/* Typing Indicator */}
                  {typingUser && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic', paddingLeft: '8px' }}>
                      {typingUser} is typing...
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input Box */}
                <form
                  onSubmit={handleSendMessage}
                  style={{
                    padding: '16px 20px',
                    borderTop: '1px solid var(--border-color)',
                    backgroundColor: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <input
                    type="text"
                    placeholder={`Message ${other?.name || '...'}`}
                    value={inputText}
                    onChange={handleInputChange}
                    style={{
                      flex: 1,
                      padding: '12px 18px',
                      borderRadius: 'var(--radius-full)',
                      border: '1.5px solid var(--border-color)',
                      outline: 'none',
                      fontSize: '0.92rem',
                      backgroundColor: 'var(--background)'
                    }}
                  />
                  <button
                    type="submit"
                    disabled={!inputText.trim()}
                    className="btn btn-primary"
                    style={{
                      borderRadius: '50%',
                      width: '46px',
                      height: '46px',
                      padding: 0,
                      opacity: inputText.trim() ? 1 : 0.6
                    }}
                    title="Send message"
                  >
                    <Send size={18} />
                  </button>
                </form>
              </>
            ) : (
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  padding: '40px',
                  color: 'var(--text-muted)'
                }}
              >
                <MessageSquare size={54} color="var(--border-color)" style={{ marginBottom: '16px' }} />
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--secondary)' }}>
                  Your TrustyTails Inbox
                </h3>
                <p style={{ fontSize: '0.9rem', marginTop: '6px' }}>
                  Select an active conversation on the left to message your pet sitter or owner.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 320px 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Messages;
