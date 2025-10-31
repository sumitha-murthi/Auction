// src/components/Header.jsx (Updated)

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="app-header">
      <Link to="/" className="logo-link"><h1>Indicart Auctions</h1></Link>
      <nav>
        {user ? (
          <>
            {user.role === 'creator' && <Link to="/upload" className="nav-link">Upload Art</Link>}
            {user.role === 'admin' && <Link to="/admin" className="nav-link">Admin Panel</Link>}
            <span>Welcome, {user.name}!</span>
            <button onClick={logout} className="nav-button">Logout</button>
          </>
        ) : (
          // Simplified view for logged-out users
          <Link to="/login" className="nav-link">Login</Link>
        )}
      </nav>
    </header>
  );
};

export default Header;