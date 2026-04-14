import React, { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import Toast from '../components/Toast';

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Books', 'Home & Kitchen', 'Sports'];

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchInput, setSearchInput] = useState('');
  const [toast, setToast] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();

  // Read search param from URL
  const searchParam = new URLSearchParams(location.search).get('search') || '';

  const fetchProducts = useCallback(async (search, category) => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (category && category !== 'All') params.category = category;

      const res = await axios.get('/api/products', { params });
      setProducts(res.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Sync search input with URL param
  useEffect(() => {
    setSearchInput(searchParam);
    fetchProducts(searchParam, activeCategory);
  }, [searchParam, activeCategory, fetchProducts]);

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat);
    // Clear search when changing category
    navigate('/');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate(`/?search=${encodeURIComponent(searchInput)}`);
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  return (
    <div>
      {/* Hero Banner */}
      <div className="hero-banner">
        <h1>🛍️ Welcome to ShopMart</h1>
        <p>Millions of products. Unbeatable prices. Fast delivery.</p>

        {/* Mobile Search (hidden on desktop via CSS) */}
        <form
          onSubmit={handleSearchSubmit}
          style={{ display: 'flex', maxWidth: 500, margin: '16px auto 0', gap: 0 }}
        >
          <input
            type="text"
            placeholder="Search products..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            style={{
              flex: 1, padding: '10px 14px', border: 'none',
              borderRadius: '4px 0 0 4px', fontSize: '0.95rem', outline: 'none'
            }}
          />
          <button
            type="submit"
            style={{
              background: '#ff9900', border: 'none', padding: '0 18px',
              borderRadius: '0 4px 4px 0', fontSize: '1.1rem', cursor: 'pointer'
            }}
          >
            🔍
          </button>
        </form>
      </div>

      {/* Category Filter Bar */}
      <div className="category-bar">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`cat-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => handleCategoryClick(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Section */}
      <div className="products-section">
        {/* Title */}
        <h2 className="section-title">
          {searchParam
            ? `Results for "${searchParam}"`
            : activeCategory === 'All'
            ? 'All Products'
            : activeCategory}
        </h2>

        {loading ? (
          <div className="loading">Loading products...</div>
        ) : products.length === 0 ? (
          <div className="no-results">
            <p>😕 No products found.</p>
            <p style={{ fontSize: '0.9rem', marginTop: 8 }}>
              Try a different search term or category.
            </p>
          </div>
        ) : (
          <div className="products-grid">
            {products.map(product => (
              <ProductCard
                key={product._id}
                product={product}
                onToast={showToast}
              />
            ))}
          </div>
        )}
      </div>

      {/* Toast notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default HomePage;
