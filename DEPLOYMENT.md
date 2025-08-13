# Deployment Guide

This guide covers deploying the WhatsApp Web Clone to various platforms.

## Prerequisites

1. **MongoDB Atlas Setup**
   - Create a free MongoDB Atlas account at https://www.mongodb.com/atlas
   - Create a new cluster
   - Create a database user
   - Get your connection string
   - Whitelist your IP addresses (or use 0.0.0.0/0 for all IPs)

2. **Environment Variables**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/whatsapp?retryWrites=true&w=majority
   NODE_ENV=production
   PORT=5000
   ```

## Deployment Options

### 1. Vercel (Recommended - Free Tier Available)

**Step 1: Prepare for deployment**
```bash
# Install Vercel CLI
npm i -g vercel

# Build the client
cd client && npm run build && cd ..
```

**Step 2: Deploy**
```bash
# Deploy to Vercel
vercel --prod
```

**Step 3: Set Environment Variables**
- Go to your Vercel dashboard
- Select your project
- Go to Settings > Environment Variables
- Add:
  - `MONGODB_URI`: Your MongoDB connection string
  - `NODE_ENV`: `production`

**Step 4: Redeploy**
```bash
vercel --prod
```

### 2. Render (Free Tier Available)

**Step 1: Create a new Web Service**
- Go to https://render.com
- Connect your GitHub repository
- Choose "Web Service"

**Step 2: Configure Build Settings**
- **Build Command**: `npm install && cd client && npm install && npm run build`
- **Start Command**: `npm start`
- **Node Version**: 18 or higher

**Step 3: Set Environment Variables**
- Add `MONGODB_URI` with your MongoDB connection string
- Add `NODE_ENV` as `production`

### 3. Heroku

**Step 1: Install Heroku CLI**
```bash
# Install Heroku CLI from https://devcenter.heroku.com/articles/heroku-cli
```

**Step 2: Create and Deploy**
```bash
# Login to Heroku
heroku login

# Create a new app
heroku create your-whatsapp-clone

# Set environment variables
heroku config:set MONGODB_URI="your-mongodb-connection-string"
heroku config:set NODE_ENV=production

# Deploy
git add .
git commit -m "Deploy to Heroku"
git push heroku main
```

### 4. Railway

**Step 1: Connect Repository**
- Go to https://railway.app
- Connect your GitHub repository
- Select your repository

**Step 2: Configure**
- Railway will auto-detect Node.js
- Set environment variables:
  - `MONGODB_URI`: Your MongoDB connection string
  - `NODE_ENV`: `production`

**Step 3: Deploy**
- Railway will automatically deploy on push to main branch

## Post-Deployment Setup

### 1. Process Sample Payloads

After deployment, you need to populate your database with sample data:

**Option A: Run locally and connect to production DB**
```bash
# Update .env with production MongoDB URI
MONGODB_URI=your-production-mongodb-uri npm run process-payloads
```

**Option B: Use MongoDB Compass or Studio 3T**
- Connect to your MongoDB Atlas cluster
- Import the sample data manually

### 2. Test the Application

1. **Visit your deployed URL**
2. **Check if conversations load** (should be empty initially)
3. **Process payloads** to populate data
4. **Test real-time messaging**
5. **Test on mobile devices**

## Troubleshooting

### Common Issues

**1. "Cannot connect to MongoDB"**
- Check your MongoDB URI
- Ensure IP whitelist includes your deployment platform
- Verify database user permissions

**2. "404 Not Found" on refresh**
- Ensure your platform serves `index.html` for all routes
- Check `vercel.json` or platform-specific routing config

**3. "Socket.IO connection failed"**
- Ensure WebSocket support is enabled
- Check CORS configuration
- Verify the Socket.IO endpoint

**4. "Build failed"**
- Check Node.js version (use 16+)
- Ensure all dependencies are in `package.json`
- Check build logs for specific errors

### Platform-Specific Notes

**Vercel:**
- Supports serverless functions
- WebSocket connections may have limitations
- Use `vercel.json` for routing configuration

**Render:**
- Full server support
- Better for WebSocket connections
- Free tier has sleep mode (spins down after inactivity)

**Heroku:**
- Full server support
- Excellent for WebSocket connections
- Free tier discontinued (paid plans available)

**Railway:**
- Full server support
- Good WebSocket support
- Usage-based pricing

## Performance Optimization

### 1. Database Indexing
```javascript
// Add these indexes in MongoDB
db.processed_messages.createIndex({ "wa_id": 1, "timestamp": 1 })
db.processed_messages.createIndex({ "id": 1 })
```

### 2. Client Optimization
- Enable gzip compression
- Use CDN for static assets
- Implement message pagination for large conversations

### 3. Server Optimization
- Use connection pooling for MongoDB
- Implement rate limiting
- Add caching for frequently accessed data

## Security Considerations

1. **Environment Variables**
   - Never commit `.env` files
   - Use platform-specific environment variable management

2. **Database Security**
   - Use strong passwords
   - Limit IP access when possible
   - Enable MongoDB authentication

3. **API Security**
   - Implement rate limiting
   - Add input validation
   - Use HTTPS in production

## Monitoring

### 1. Application Monitoring
- Use platform-specific monitoring tools
- Monitor response times and error rates
- Set up alerts for downtime

### 2. Database Monitoring
- Monitor MongoDB Atlas metrics
- Set up alerts for high CPU/memory usage
- Track connection counts

## Scaling

### 1. Horizontal Scaling
- Use load balancers
- Implement session affinity for Socket.IO
- Consider Redis for session storage

### 2. Database Scaling
- Use MongoDB sharding for large datasets
- Implement read replicas
- Consider caching frequently accessed data

## Support

If you encounter issues:
1. Check the deployment platform's documentation
2. Review application logs
3. Test locally with production environment variables
4. Check MongoDB Atlas logs and metrics