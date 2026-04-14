import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProductCard = ({ product, onToast }) => {
  const { user, addToCart } = useAuth();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setAdding(true);
    const result = await addToCart(product);
    setAdding(false);
    if (result.success) {
      onToast('✅ Added to cart!', 'success');
    } else {
      onToast(result.message || 'Error adding to cart', 'error');
    }
  };

  const handleBuyNow = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setAdding(true);
    const result = await addToCart(product);
    setAdding(false);
    if (result.success) {
      navigate('/cart');
    } else {
      onToast(result.message || 'Error', 'error');
    }
  };

  // Render star rating
  const renderStars = (rating) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let stars = '';
    for (let i = 0; i < full; i++) stars += '★';
    if (half) stars += '½';
    return stars;
  };

  return (
    <div className="product-card">
      <img
        className="product-image"
        src={product.image}
        alt={product.name}
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
        }}
      />
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-rating">
          <span style={{ color: '#f0a500' }}>{renderStars(product.rating)}</span>
          {' '}({product.reviews?.toLocaleString()})
        </p>
        <p className="product-price">
          <span>₹</span>
          {(product.price * 83).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
          <small style={{ fontSize: '0.7rem', color: '#888', marginLeft: '6px' }}>
            (${product.price})
          </small>
        </p>
        <div className="product-actions">
          <button
            className="btn-add-cart"
            onClick={handleAddToCart}
            disabled={adding}
          >
            {adding ? '...' : '+ Cart'}
          </button>
          <button
            className="btn-buy-now"
            onClick={handleBuyNow}
            disabled={adding}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
