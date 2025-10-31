// src/App.jsx (Final Updated with Protected Routes)

import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import axios from 'axios';
import io from 'socket.io-client';
import Header from './components/Header';
import AuctionListPage from './pages/AuctionListPage';
import AuctionDetailPage from './pages/AuctionDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UploadPage from './pages/UploadPage';
import AdminPage from './pages/AdminPage';
import ProtectedRoute from './components/ProtectedRoute';

// Establish socket connection
const socket = io('http://localhost:4000');

function App() {
  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch initial auction data
  useEffect(() => {
    const fetchAuctions = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:4000/api/auctions');
        setAuctions(response.data);
      } catch (error) {
        console.error("Error fetching auctions:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAuctions();
  }, []);

  // Listen for real-time bid updates
  useEffect(() => {
    socket.on('bidUpdate', (updatedAuction) => {
      setAuctions((prevAuctions) =>
        prevAuctions.map((auction) =>
          auction._id === updatedAuction._id ? updatedAuction : auction
        )
      );
    });
    socket.on('auctionApproved', (newAuction) => {
      setAuctions((prevAuctions) => [...prevAuctions, newAuction]);
    });

    return () => {
      socket.off('bidUpdate');
      socket.off('auctionApproved'); 
    };
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="App">
      <Header />
      <main>
        <Routes>
          {/* --- Public Routes --- */}
          <Route path="/" element={<AuctionListPage auctions={auctions} />} />
          <Route 
            path="/auction/:id" 
            element={<AuctionDetailPage auctions={auctions} socket={socket} />} 
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* --- Protected Routes --- */}
          <Route 
            path="/upload" 
            element={
              <ProtectedRoute roles={['creator']}>
                <UploadPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute roles={['admin']}>
                <AdminPage />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
