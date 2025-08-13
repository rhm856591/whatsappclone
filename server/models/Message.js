const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  wa_id: { type: String, required: true },
  from: { type: String, required: true },
  to: { type: String },
  body: { type: String, required: true },
  type: { type: String, default: 'text' },
  timestamp: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['sent', 'delivered', 'read', 'failed'],
    default: 'sent'
  },
  direction: {
    type: String,
    enum: ['incoming', 'outgoing'],
    required: true
  },
  contact: {
    name: String,
    wa_id: String
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Index for efficient queries
messageSchema.index({ wa_id: 1, timestamp: 1 });
messageSchema.index({ id: 1 });

module.exports = mongoose.model('Message', messageSchema, 'processed_messages');