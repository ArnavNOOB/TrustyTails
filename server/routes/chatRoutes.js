const express = require('express');
const router = express.Router();
const {
  getConversations,
  getOrCreateConversation,
  getMessages,
  sendMessage
} = require('../controllers/chatController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/conversations')
  .get(getConversations)
  .post(getOrCreateConversation);

router.route('/messages/:conversationId')
  .get(getMessages);

router.route('/messages')
  .post(sendMessage);

module.exports = router;
