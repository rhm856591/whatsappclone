#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 WhatsApp Web Clone - Demo Setup');
console.log('=====================================\n');

// Check if sample payloads exist
const payloadsDir = path.join(__dirname, 'whatsapp sample payloads');
if (!fs.existsSync(payloadsDir)) {
  console.log('❌ Sample payloads directory not found!');
  console.log('Please ensure the "whatsapp sample payloads" directory exists with JSON files.\n');
  process.exit(1);
}

const payloadFiles = fs.readdirSync(payloadsDir).filter(f => f.endsWith('.json'));
console.log(`✅ Found ${payloadFiles.length} payload files:`);
payloadFiles.forEach(file => console.log(`   - ${file}`));
console.log('');

// Check environment setup
const envExists = fs.existsSync('.env');
console.log(`📝 Environment file: ${envExists ? '✅ Found' : '❌ Missing'}`);

if (!envExists) {
  console.log('Creating .env file from template...');
  const envTemplate = `MONGODB_URI=mongodb://localhost:27017/whatsapp
PORT=5000
NODE_ENV=development`;
  
  fs.writeFileSync('.env', envTemplate);
  console.log('✅ Created .env file with default settings');
  console.log('💡 Update MONGODB_URI in .env with your MongoDB connection string\n');
} else {
  console.log('✅ Environment file exists\n');
}

// Check if dependencies are installed
const nodeModulesExists = fs.existsSync('node_modules');
const clientNodeModulesExists = fs.existsSync('client/node_modules');

console.log('📦 Dependencies:');
console.log(`   Server: ${nodeModulesExists ? '✅ Installed' : '❌ Missing'}`);
console.log(`   Client: ${clientNodeModulesExists ? '✅ Installed' : '❌ Missing'}`);

if (!nodeModulesExists || !clientNodeModulesExists) {
  console.log('\n🔧 To install dependencies, run:');
  console.log('   npm run install-all\n');
}

// Show next steps
console.log('🎯 Next Steps:');
console.log('1. Update .env with your MongoDB connection string');
console.log('2. Install dependencies: npm run install-all');
console.log('3. Process sample data: npm run process-payloads');
console.log('4. Start development: npm run dev');
console.log('5. Open http://localhost:3000 in your browser\n');

console.log('🌐 For deployment:');
console.log('- See DEPLOYMENT.md for detailed instructions');
console.log('- Supports Vercel, Render, Heroku, Railway\n');

console.log('📚 Documentation:');
console.log('- README.md - Complete project documentation');
console.log('- DEPLOYMENT.md - Deployment guide');
console.log('- API endpoints available at /api/conversations and /api/messages\n');

console.log('✨ Happy coding!');