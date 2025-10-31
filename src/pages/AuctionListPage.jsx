// src/pages/AuctionListPage.jsx (Updated)

import React from 'react';
// We no longer need to import mockAuctions here
import AuctionCard from '../components/AuctionCard';

// The component now receives 'auctions' as a prop
const AuctionListPage = ({ auctions }) => {
  return (
    <div className="auction-list-container">
      <h2>Live Auctions</h2>
      <div className="auction-grid">
        {auctions.map((auction) => (
          // Change auction.id to auction._id
          <AuctionCard key={auction._id} auction={auction} />
        ))}
      </div>
    </div>
  );
};
export default AuctionListPage;