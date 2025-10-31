const mongoose = require('mongoose');

const auctionItemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    artistName: { // <-- ADD THIS FIELD
      type: String,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    starting_price: {
      type: Number,
      required: true,
    },
    currentBid: {
      type: Number,
      // Initially, the current bid is the starting price
      default: function () {
        return this.starting_price;
      },
    },
    creator: {
      // We will create the User model later
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', 
      // required: true,
    },
    winner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    auction_state: {
      type: String,
      enum: ['pending_approval', 'active', 'sold', 'unsold', 'rejected'],
      default: 'pending_approval',
    },
    endTime: {
      type: Date,
      required: true,
    },
  },
  {
    // This automatically adds `createdAt` and `updatedAt` fields
    timestamps: true,
  }
);

module.exports = mongoose.model('AuctionItem', auctionItemSchema);