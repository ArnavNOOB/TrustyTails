const Conversation = require('../models/Conversation');
const Message = require('../models/Message');
const User = require('../models/User');

// @desc    Get user's conversations
// @route   GET /api/conversations
// @access  Private
const getConversations = async (req, res, next) => {
  try {
    const conversations = await Conversation.find({
      participants: req.user._id
    })
      .populate('participants', 'name email role profileImage location availabilityStatus')
      .populate('lastMessage')
      .sort({ updatedAt: -1 });

    // Calculate unread count for each conversation for this user
    const formatted = await Promise.all(
      conversations.map(async (conv) => {
        const unreadCount = await Message.countDocuments({
          conversationId: conv._id,
          receiverId: req.user._id,
          readStatus: false
        });

        // Identify other participant
        const otherParticipant = conv.participants.find(
          (p) => p._id.toString() !== req.user._id.toString()
        );

        return {
          _id: conv._id,
          participants: conv.participants,
          otherParticipant,
          lastMessageText: conv.lastMessageText || (conv.lastMessage ? conv.lastMessage.content : ''),
          lastMessageAt: conv.lastMessageAt || conv.updatedAt,
          unreadCount
        };
      })
    );

    res.json({
      success: true,
      data: formatted
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get or create conversation with a user
// @route   POST /api/conversations
// @access  Private
const getOrCreateConversation = async (req, res, next) => {
  try {
    const { recipientId } = req.body;

    if (!recipientId) {
      return res.status(400).json({ success: false, message: 'Recipient ID is required' });
    }

    if (recipientId === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'Cannot create conversation with yourself' });
    }

    // Check if recipient exists
    const recipient = await User.findById(recipientId).select('-password');
    if (!recipient) {
      return res.status(404).json({ success: false, message: 'Recipient user not found' });
    }

    let conversation = await Conversation.findOne({
      participants: { $all: [req.user._id, recipientId] }
    }).populate('participants', 'name email role profileImage location availabilityStatus');

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [req.user._id, recipientId],
        lastMessageText: '',
        lastMessageAt: new Date()
      });

      conversation = await Conversation.findById(conversation._id).populate(
        'participants',
        'name email role profileImage location availabilityStatus'
      );
    }

    const otherParticipant = conversation.participants.find(
      (p) => p._id.toString() !== req.user._id.toString()
    );

    res.json({
      success: true,
      data: {
        _id: conversation._id,
        participants: conversation.participants,
        otherParticipant,
        lastMessageText: conversation.lastMessageText,
        lastMessageAt: conversation.lastMessageAt,
        unreadCount: 0
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get messages for a conversation
// @route   GET /api/messages/:conversationId
// @access  Private
const getMessages = async (req, res, next) => {
  try {
    const { conversationId } = req.params;

    const conversation = await Conversation.findById(conversationId);
    if (!conversation) {
      return res.status(404).json({ success: false, message: 'Conversation not found' });
    }

    // Security check: Only participants can read messages
    const isParticipant = conversation.participants.some(
      (p) => p.toString() === req.user._id.toString()
    );

    if (!isParticipant) {
      return res.status(403).json({
        success: false,
        message: 'Security Alert: You are not authorized to view messages in this conversation'
      });
    }

    const messages = await Message.find({ conversationId })
      .populate('senderId', 'name profileImage')
      .sort({ createdAt: 1 });

    // Mark messages as read for this user
    await Message.updateMany(
      {
        conversationId,
        receiverId: req.user._id,
        readStatus: false
      },
      {
        $set: { readStatus: true }
      }
    );

    res.json({
      success: true,
      data: messages
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Send message (HTTP fallback/direct)
// @route   POST /api/messages
// @access  Private
const sendMessage = async (req, res, next) => {
  try {
    const { conversationId, content } = req.body;

    if (!conversationId || !content || content.trim() === '') {
      return res.status(400).json({ success: false, message: 'Conversation ID and message content are required' });
    }

    const conversation = await Conversation.findById(conversationId);
    if (!conversation) {
      return res.status(404).json({ success: false, message: 'Conversation not found' });
    }

    const isParticipant = conversation.participants.some(
      (p) => p.toString() === req.user._id.toString()
    );

    if (!isParticipant) {
      return res.status(403).json({ success: false, message: 'Not authorized to send messages in this conversation' });
    }

    const receiverId = conversation.participants.find(
      (p) => p.toString() !== req.user._id.toString()
    );

    const message = await Message.create({
      conversationId,
      senderId: req.user._id,
      receiverId,
      content: content.trim()
    });

    conversation.lastMessage = message._id;
    conversation.lastMessageText = content.trim();
    conversation.lastMessageSender = req.user._id;
    conversation.lastMessageAt = new Date();
    await conversation.save();

    const populatedMessage = await Message.findById(message._id).populate('senderId', 'name profileImage');

    res.status(201).json({
      success: true,
      data: populatedMessage
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getConversations,
  getOrCreateConversation,
  getMessages,
  sendMessage
};
