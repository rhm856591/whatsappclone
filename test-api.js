const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

async function testAPI() {
  console.log('🧪 Testing WhatsApp Web Clone API');
  console.log('==================================\n');

  try {
    // Test health endpoint
    console.log('1. Testing health endpoint...');
    const healthResponse = await axios.get(`${API_BASE}/health`);
    console.log('✅ Health check:', healthResponse.data);
    console.log('');

    // Test conversations endpoint
    console.log('2. Testing conversations endpoint...');
    const conversationsResponse = await axios.get(`${API_BASE}/conversations`);
    console.log(`✅ Found ${conversationsResponse.data.length} conversations`);
    
    if (conversationsResponse.data.length > 0) {
      const firstConversation = conversationsResponse.data[0];
      console.log('   Sample conversation:', {
        name: firstConversation.contact.name,
        wa_id: firstConversation.wa_id,
        lastMessage: firstConversation.lastMessage.body.substring(0, 50) + '...'
      });
      
      // Test messages endpoint
      console.log('\n3. Testing messages endpoint...');
      const messagesResponse = await axios.get(`${API_BASE}/messages/conversation/${firstConversation.wa_id}`);
      console.log(`✅ Found ${messagesResponse.data.length} messages for ${firstConversation.contact.name}`);
      
      if (messagesResponse.data.length > 0) {
        const firstMessage = messagesResponse.data[0];
        console.log('   Sample message:', {
          body: firstMessage.body.substring(0, 50) + '...',
          direction: firstMessage.direction,
          status: firstMessage.status
        });
      }
    } else {
      console.log('⚠️  No conversations found. Run "npm run process-payloads" to populate sample data.');
    }

    console.log('\n✅ All API tests passed!');
    console.log('🚀 Your WhatsApp Web Clone backend is working correctly.');
    
  } catch (error) {
    console.error('❌ API test failed:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Make sure the server is running:');
      console.log('   npm run server');
    } else if (error.response) {
      console.log('   Status:', error.response.status);
      console.log('   Data:', error.response.data);
    }
  }
}

// Only run if called directly
if (require.main === module) {
  testAPI();
}

module.exports = testAPI;