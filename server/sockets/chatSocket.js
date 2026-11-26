const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

const onlineUsers = new Map(); // userId -> Set of socketIds

const initChatSocket = (io) => {
  // Socket auth middleware
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token || socket.handshake.query?.token;
      if (!token) {
        return next(new Error('Authentication error: No token provided'));
      }

      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'trustytails_super_secret_jwt_key_2026_secure'
      );

      const user = await User.findById(decoded.id).select('-password');
      if (!user) {
        return next(new Error('Authentication error: User not found'));
      }

      socket.user = user;
      next();
    } catch (err) {
      next(new Error('Authentication error: Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    const userId = socket.user._id.toString();

    // Register user in onlineUsers
    if (!onlineUsers.has(userId)) {
      onlineUsers.set(userId, new Set());
    }
    onlineUsers.get(userId).add(socket.id);

    // Join personal room for personal alerts and calls
    socket.join(`user_${userId}`);

    // Broadcast online status
    io.emit('user_status', { userId, status: 'online' });

    // Join a conversation room
    socket.on('join_conversation', async (conversationId) => {
      try {
        const conversation = await Conversation.findById(conversationId);
        if (!conversation) {
          return socket.emit('error', { message: 'Conversation not found' });
        }

        // Verify user is participant
        const isParticipant = conversation.participants.some(
          (p) => p.toString() === userId
        );

        if (!isParticipant) {
          return socket.emit('error', {
            message: 'Security Alert: You are not authorized to join this conversation'
          });
        }

        socket.join(`conv_${conversationId}`);
        socket.emit('joined_conversation', { conversationId });
      } catch (err) {
        console.error('Error joining conversation:', err);
      }
    });

    // Leave a conversation room
    socket.on('leave_conversation', (conversationId) => {
      socket.leave(`conv_${conversationId}`);
    });

    // Send a message via Socket
    socket.on('send_message', async ({ conversationId, content }) => {
      try {
        if (!conversationId || !content || !content.trim()) return;

        const conversation = await Conversation.findById(conversationId);
        if (!conversation) {
          return socket.emit('error', { message: 'Conversation not found' });
        }

        // Participant check
        const isParticipant = conversation.participants.some(
          (p) => p.toString() === userId
        );
        if (!isParticipant) {
          return socket.emit('error', { message: 'Unauthorized' });
        }

        const receiverId = conversation.participants.find(
          (p) => p.toString() !== userId
        );

        // Save message to MongoDB
        const message = await Message.create({
          conversationId,
          senderId: userId,
          receiverId,
          content: content.trim(),
          readStatus: false
        });

        // Update conversation summary
        conversation.lastMessage = message._id;
        conversation.lastMessageText = content.trim();
        conversation.lastMessageSender = userId;
        conversation.lastMessageAt = new Date();
        await conversation.save();

        const populatedMessage = await Message.findById(message._id).populate(
          'senderId',
          'name profileImage'
        );

        // Broadcast to conversation room
        io.to(`conv_${conversationId}`).emit('receive_message', populatedMessage);

        // Also notify the recipient's personal room for conversations list update & unread badge
        if (receiverId) {
          io.to(`user_${receiverId.toString()}`).emit('new_message_notification', {
            conversationId,
            message: populatedMessage
          });
        }
      } catch (err) {
        console.error('Socket send_message error:', err);
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    // Typing indicator
    socket.on('typing', ({ conversationId, isTyping }) => {
      socket.to(`conv_${conversationId}`).emit('user_typing', {
        userId,
        userName: socket.user.name,
        isTyping
      });
    });

    // Disconnect
    socket.on('disconnect', () => {
      if (onlineUsers.has(userId)) {
        const userSockets = onlineUsers.get(userId);
        userSockets.delete(socket.id);
        if (userSockets.size === 0) {
          onlineUsers.delete(userId);
          io.emit('user_status', { userId, status: 'offline' });
        }
      }
    });
  });
};

module.exports = initChatSocket;
