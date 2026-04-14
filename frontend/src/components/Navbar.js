import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, cartCount } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/?search=${encodeURIComponent(searchTerm)}`);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          🛒 ShopMart<span>®</span>
        </Link>

        {/* Search Bar */}
        <form className="navbar-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">🔍</button>
        </form>

        {/* Nav Links */}
        <div className="navbar-links">
          {user ? (
            <>
              <span className="nav-user">Hello, {user.name.split(' ')[0]}</span>
              <Link to="/orders">
                <button className="nav-btn">My Orders</button>
              </Link>
              <Link to="/cart">
                <button className="nav-btn cart-btn">
                  🛒 Cart
                  {cartCount > 0 && (
                    <span className="cart-count">{cartCount}</span>
                  )}
                </button>
              </Link>
              <button className="nav-btn" onClick={handleLogout}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <button className="nav-btn">Sign In</button>
              </Link>
              <Link to="/signup">
                <button className="nav-btn">Sign Up</button>
              </Link>
              <Link to="/cart">
                <button className="nav-btn cart-btn">
                  🛒 Cart
                  {cartCount > 0 && (
                    <span className="cart-count">{cartCount}</span>
                  )}
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
