const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const moment = require('moment');

// Get messages for a specific conversation
router.get('/conversation/:wa_id', async (req, res) => {
  try {
    const { wa_id } = req.params;
    const messages = await Message.find({ wa_id })
      .sort({ timestamp: 1 });
    
    res.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// Send a new message
router.post('/send', async (req, res) => {
  try {
    const { wa_id, body, contactName } = req.body;
    
    const newMessage = new Message({
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      wa_id,
      from: '918329446654', // Business number
      to: wa_id,
      body,
      type: 'text',
      timestamp: Math.floor(Date.now() / 1000),
      status: 'sent',
      direction: 'outgoing',
      contact: {
        name: contactName,
        wa_id
      }
    });

    await newMessage.save();
    
    // Emit to all clients in this conversation
    const io = req.app.get('io');
    io.to(wa_id).emit('new-message', newMessage);
    
    res.status(201).json(newMessage);
  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// Update message status
router.patch('/status/:messageId', async (req, res) => {
  try {
    const { messageId } = req.params;
    const { status } = req.body;
    
    const message = await Message.findOneAndUpdate(
      { id: messageId },
      { status, updatedAt: new Date() },
      { new: true }
    );
    
    if (!message) {
      return res.status(404).json({ error: 'Message not found' });
    }
    
    // Emit status update
    const io = req.app.get('io');
    io.to(message.wa_id).emit('message-status-update', { messageId, status });
    
    res.json(message);
  } catch (error) {
    console.error('Error updating message status:', error);
    res.status(500).json({ error: 'Failed to update message status' });
  }
});

module.exports = router;