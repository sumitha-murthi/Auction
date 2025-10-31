// src/pages/AuctionDetailPage.jsx (Updated Layout + Bid Logic)

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import AuctionTimer from '../components/AuctionTimer';
import { useAuth } from '../context/AuthContext';

const AuctionDetailPage = ({ auctions, socket }) => {
  const { id } = useParams();
  const { user } = useAuth();
  
  const auction = auctions.find((a) => a._id === id);
  
  const [bidAmount, setBidAmount] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (socket && id) {
      socket.emit('joinAuction', id);
    }
  }, [socket, id]);

  if (!auction) {
    return <div>Loading auction details...</div>;
  }
  
  const isAuctionEnded = new Date(auction.endTime) < new Date();
  const minNextBid = auction.currentBid + 10;

  const placeBid = async () => {
    const newBid = parseInt(bidAmount);
    if (isNaN(newBid) || newBid < minNextBid) {
      setError(`Your bid must be at least ₹${minNextBid}.`);
      return;
    }

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
      };
      await axios.post(`http://localhost:4000/api/auctions/${id}/bids`, { bidAmount: newBid }, config);
      setBidAmount('');
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred.');
    }
  };

  return (
    <div className="auction-detail-page">
      <Link to="/" className="back-button">Back</Link>

      {/* NEW container for the info boxes */}
      <div className="detail-info-bar">
        <div className="current-bid-box">
          <span className="label">Current Bid</span>
          <span className="value-large">₹{auction.currentBid}</span>
        </div>

        <div className="timer-box">
          <span>🕒</span> <AuctionTimer endTime={auction.endTime} />
        </div>
      </div>

      {/* The art container no longer holds the bid/timer info */}
      <div className="detail-art-container">
        <img src={auction.imageUrl} alt={auction.title} className="detail-art-image" />
      </div>

      <div className="bidding-section">
        {isAuctionEnded ? (
          <div className="auction-ended-message">This auction has ended.</div>
        ) : user ? (
          user.role === 'bidder' ? (
            <>
              <input
                type="number"
                className="bid-input"
                placeholder={`Enter ₹${minNextBid} or more`}
                value={bidAmount}
                onChange={(e) => setBidAmount(e.target.value)}
              />
              <button className="bid-button-large" onClick={placeBid}>
                Place Your Bid
              </button>
            </>
          ) : (
            <div className="auction-ended-message">Only bidders can place bids.</div>
          )
        ) : (
          <div className="auction-ended-message">
            <Link to="/login">Please login to place a bid.</Link>
          </div>
        )}
      </div>

      {error && <p className="error-message">{error}</p>}
      
      <div className="detail-text-info">
        <h2>{auction.title}</h2>
        <p className="creator-name">by {auction.artistName || auction.creator?.name || 'Unknown Artist'}</p>
        <p className="description">{auction.description}</p>
      </div>
    </div>
  );
};

export default AuctionDetailPage;
