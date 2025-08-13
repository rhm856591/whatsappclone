const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// Get all conversations with latest message
router.get('/', async (req, res) => {
  try {
    const conversations = await Message.aggregate([
      {
        $sort: { timestamp: -1 }
      },
      {
        $group: {
          _id: '$wa_id',
          latestMessage: { $first: '$$ROOT' },
          unreadCount: {
            $sum: {
              $cond: [
                { $and: [
                  { $eq: ['$direction', 'incoming'] },
                  { $ne: ['$status', 'read'] }
                ]},
                1,
                0
              ]
            }
          }
        }
      },
      {
        $project: {
          wa_id: '$_id',
          contact: '$latestMessage.contact',
          lastMessage: {
            body: '$latestMessage.body',
            timestamp: '$latestMessage.timestamp',
            status: '$latestMessage.status',
            direction: '$latestMessage.direction'
          },
          unreadCount: 1
        }
      },
      {
        $sort: { 'lastMessage.timestamp': -1 }
      }
    ]);

    res.json(conversations);
  } catch (error) {
    console.error('Error fetching conversations:', error);
    res.status(500).json({ error: 'Failed to fetch conversations' });
  }
});

module.exports = router;