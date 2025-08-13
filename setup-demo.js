const mongoose = require('mongoose');
require('dotenv').config();

// Simple demo setup script
async function setupDemo() {
  try {
    // For demo purposes, use a local MongoDB or update with your Atlas URI
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/whatsapp';
    
    console.log('🔗 Connecting to MongoDB...');
    console.log('MongoDB URI:', mongoUri.replace(/\/\/.*@/, '//***:***@')); // Hide credentials
    
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB successfully!');
    
    // Test the connection
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('📊 Available collections:', collections.map(c => c.name));
    
    mongoose.connection.close();
    console.log('🔌 Connection closed');
    
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    console.log('\n💡 To fix this:');
    console.log('1. Update your .env file with a valid MongoDB URI');
    console.log('2. For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/whatsapp');
    console.log('3. For local MongoDB: mongodb://localhost:27017/whatsapp');
  }
}

setupDemo();