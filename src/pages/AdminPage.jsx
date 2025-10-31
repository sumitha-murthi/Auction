// src/pages/AdminPage.jsx (Fully implemented)

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const AdminPage = () => {
  const [pendingAuctions, setPendingAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchPendingAuctions = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        const { data } = await axios.get('http://localhost:4000/api/auctions/pending', config);
        setPendingAuctions(data);
      } catch (error) {
        console.error('Failed to fetch pending auctions', error);
      } finally {
        setLoading(false);
      }
    };

    if (user?.role === 'admin') {
      fetchPendingAuctions();
    }
  }, [user]);

  const handleStatusUpdate = async (id, status) => {
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
      };
      await axios.put(`http://localhost:4000/api/auctions/${id}/status`, { status }, config);
      // Remove the item from the list for instant UI feedback
      setPendingAuctions(pendingAuctions.filter((auction) => auction._id !== id));
    } catch (error) {
      console.error('Failed to update status', error);
      alert('Failed to update status.');
    }
  };

  if (loading) return <div>Loading pending approvals...</div>;

  return (
    <div className="admin-panel">
      <h2>Pending Artwork Approvals</h2>
      {pendingAuctions.length === 0 ? (
        <p>No artworks are currently pending approval.</p>
      ) : (
        <div className="pending-list">
          {pendingAuctions.map((auction) => (
            <div key={auction._id} className="pending-item-card">
              <img src={auction.imageUrl} alt={auction.title} />
              <div className="item-details">
                <h3>{auction.title}</h3>
                <p><strong>Creator:</strong> {auction.creator.name} ({auction.creator.email})</p>
                <p><strong>Description:</strong> {auction.description}</p>
                <p><strong>Starting Price:</strong> ₹{auction.starting_price}</p>
              </div>
              <div className="item-actions">
                <button className="approve-btn" onClick={() => handleStatusUpdate(auction._id, 'active')}>Approve</button>
                <button className="reject-btn" onClick={() => handleStatusUpdate(auction._id, 'rejected')}>Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminPage;