// server/index.js (Final Merged & Updated)

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const connectDB = require('./config/db');
const auctionRoutes = require('./routes/auctionRoutes'); 
const userRoutes = require('./routes/userRoutes'); // Import user routes

require('dotenv').config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Create HTTP server
const server = http.createServer(app);

// Create Socket.IO server
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // React frontend
    methods: ["GET", "POST"]
  }
});

// --- Add this middleware ---
// Make `io` available in all API requests
app.use((req, res, next) => {
  req.io = io;
  next();
});
// ---------------------------

// Base route
app.get('/', (req, res) => {
  res.send('Indicart Auction Backend is running!');
});

// Use the routes
app.use('/api/auctions', auctionRoutes);
app.use('/api/users', userRoutes); // ✅ Added user routes

// Socket.IO connection
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // Join a specific auction room
  socket.on('joinAuction', (auctionId) => {
    socket.join(auctionId);
    console.log(`User ${socket.id} joined room ${auctionId}`);
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

// Start server
const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
