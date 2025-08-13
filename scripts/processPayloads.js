const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const Message = require('../server/models/Message');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/whatsapp')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

async function processPayloads() {
  try {
    const payloadsDir = path.join(__dirname, '../whatsapp sample payloads');
    const files = fs.readdirSync(payloadsDir);
    
    console.log('Processing payload files...');
    
    for (const file of files) {
      if (!file.endsWith('.json')) continue;
      
      const filePath = path.join(payloadsDir, file);
      const payload = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      
      console.log(`Processing ${file}...`);
      
      if (payload.metaData && payload.metaData.entry) {
        for (const entry of payload.metaData.entry) {
          for (const change of entry.changes) {
            if (change.field === 'messages' && change.value.messages) {
              // Process messages
              for (const msg of change.value.messages) {
                const contact = change.value.contacts?.[0];
                
                const messageData = {
                  id: msg.id,
                  wa_id: msg.from,
                  from: msg.from,
                  to: change.value.metadata?.display_phone_number,
                  body: msg.text?.body || msg.body || 'Media message',
                  type: msg.type || 'text',
                  timestamp: parseInt(msg.timestamp),
                  status: 'delivered', // Default status for incoming messages
                  direction: 'incoming',
                  contact: {
                    name: contact?.profile?.name || `User ${msg.from.slice(-4)}`,
                    wa_id: msg.from
                  }
                };
                
                try {
                  await Message.findOneAndUpdate(
                    { id: msg.id },
                    messageData,
                    { upsert: true, new: true }
                  );
                  console.log(`✓ Processed message: ${msg.id}`);
                } catch (error) {
                  if (error.code !== 11000) { // Ignore duplicate key errors
                    console.error(`Error processing message ${msg.id}:`, error.message);
                  }
                }
              }
            }
            
            // Process status updates
            if (change.field === 'messages' && change.value.statuses) {
              for (const status of change.value.statuses) {
                try {
                  // Try to update using both id and meta_msg_id
                  const updated = await Message.findOneAndUpdate(
                    { $or: [{ id: status.id }, { id: status.meta_msg_id }] },
                    { 
                      status: status.status,
                      updatedAt: new Date()
                    },
                    { new: true }
                  );
                  
                  if (updated) {
                    console.log(`✓ Updated status for message ${status.id || status.meta_msg_id}: ${status.status}`);
                  } else {
                    console.log(`⚠ Message not found for status update: ${status.id || status.meta_msg_id}`);
                  }
                } catch (error) {
                  console.error(`Error updating status for ${status.id || status.meta_msg_id}:`, error.message);
                }
              }
            }
          }
        }
      }
    }
    
    console.log('\n✅ All payloads processed successfully!');
    
    // Display summary
    const totalMessages = await Message.countDocuments();
    const conversations = await Message.distinct('wa_id');
    
    console.log(`\n📊 Summary:`);
    console.log(`Total messages: ${totalMessages}`);
    console.log(`Total conversations: ${conversations.length}`);
    console.log(`Conversations: ${conversations.join(', ')}`);
    
  } catch (error) {
    console.error('Error processing payloads:', error);
  } finally {
    mongoose.connection.close();
  }
}

processPayloads();