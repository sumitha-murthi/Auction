// server/routes/auctionRoutes.js (Updated)

const express = require('express');
const router = express.Router();
const { 
  getAuctions, 
  placeBid, 
  createAuction, 
  getPendingAuctions, 
  updateAuctionStatus 
} = require('../controllers/auctionController');
const { protect, isCreator, isAdmin } = require('../middleware/authMiddleware'); // Import isAdmin

// --- Public Route ---
router.get('/', getAuctions);

// --- Creator Route ---
router.post('/', protect, isCreator, createAuction);

// --- Bidder Route ---
router.post('/:id/bids', protect, placeBid);

// --- Admin Routes ---
router.get('/pending', protect, isAdmin, getPendingAuctions);
router.put('/:id/status', protect, isAdmin, updateAuctionStatus);


module.exports = router;