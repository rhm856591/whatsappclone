# WhatsApp Web Clone

A full-stack WhatsApp Web clone built with React, Node.js, MongoDB, and Socket.IO for real-time messaging.

## Features

- 📱 WhatsApp Web-like UI that's responsive and mobile-friendly
- 💬 Real-time messaging with Socket.IO
- 📊 Message status indicators (sent, delivered, read)
- 🗂️ Conversation grouping by user
- 📅 Message grouping by date
- 🔄 Webhook payload processing
- 📱 Mobile-responsive design

## Tech Stack

**Frontend:**
- React.js
- Socket.IO Client
- Axios
- Moment.js
- CSS3 (WhatsApp Web styling)

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- Socket.IO
- CORS

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd whatsapp-web-clone
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your MongoDB connection string:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/whatsapp?retryWrites=true&w=majority
   PORT=5000
   NODE_ENV=development
   ```

4. **Process sample payloads**
   ```bash
   npm run process-payloads
   ```

5. **Start the application**
   ```bash
   npm run dev
   ```

The app will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Project Structure

```
whatsapp-web-clone/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── context/        # Socket context
│   │   └── App.js
│   └── package.json
├── server/                 # Node.js backend
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   └── index.js
├── scripts/               # Utility scripts
│   └── processPayloads.js # Payload processor
├── whatsapp sample payloads/ # Sample webhook data
└── package.json
```

## API Endpoints

### Conversations
- `GET /api/conversations` - Get all conversations with latest messages

### Messages
- `GET /api/messages/conversation/:wa_id` - Get messages for a conversation
- `POST /api/messages/send` - Send a new message
- `PATCH /api/messages/status/:messageId` - Update message status

## Socket Events

### Client to Server
- `join-conversation` - Join a conversation room

### Server to Client
- `new-message` - New message received
- `message-status-update` - Message status updated

## Deployment

### Vercel (Recommended)

1. **Build the client**
   ```bash
   cd client && npm run build
   ```

2. **Deploy to Vercel**
   ```bash
   vercel --prod
   ```

3. **Set environment variables in Vercel dashboard**
   - `MONGODB_URI`
   - `NODE_ENV=production`

### Other Platforms

The app is configured to work with:
- Heroku
- Render
- Railway
- Any Node.js hosting platform

## Sample Data

The project includes sample WhatsApp webhook payloads in the `whatsapp sample payloads/` directory. Run the payload processor to populate your database:

```bash
npm run process-payloads
```

## Features Implemented

✅ **Task 1: Webhook Payload Processor**
- Reads JSON payload files
- Inserts messages into MongoDB
- Updates message statuses
- Handles multiple conversations

✅ **Task 2: WhatsApp Web-Like Interface**
- Conversation list with user grouping
- Message bubbles with timestamps
- Status indicators (sent, delivered, read)
- Responsive design for mobile and desktop
- Clean, WhatsApp-like styling

✅ **Task 3: Send Message Demo**
- Message input with WhatsApp-like styling
- Messages saved to database
- Real-time UI updates
- No external message sending (demo only)

✅ **Task 4: Deployment Ready**
- Production build configuration
- Environment variable setup
- Static file serving
- Ready for Vercel, Heroku, etc.

✅ **Bonus: Real-Time Interface**
- Socket.IO integration
- Real-time message updates
- Status update notifications
- No manual refresh needed

## Database Schema

### Messages Collection (`processed_messages`)
```javascript
{
  id: String,           // Unique message ID
  wa_id: String,        // WhatsApp ID (phone number)
  from: String,         // Sender phone number
  to: String,           // Recipient phone number
  body: String,         // Message content
  type: String,         // Message type (text, image, etc.)
  timestamp: Number,    // Unix timestamp
  status: String,       // sent, delivered, read, failed
  direction: String,    // incoming, outgoing
  contact: {
    name: String,       // Contact name
    wa_id: String       // Contact WhatsApp ID
  },
  createdAt: Date,
  updatedAt: Date
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details