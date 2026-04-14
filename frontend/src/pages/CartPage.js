import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Toast from '../components/Toast';

const CartPage = () => {
  const { cart, removeFromCart, updateCartItem, placeOrder, cartTotal } = useAuth();
  const [placing, setPlacing] = useState(false);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const showToast = (message, type = 'success') => setToast({ message, type });

  const handleRemove = async (productId) => {
    await removeFromCart(productId);
    showToast('Item removed from cart.', 'success');
  };

  const handleQtyChange = async (productId, newQty) => {
    if (newQty < 0) return;
    await updateCartItem(productId, newQty);
  };

  const handlePlaceOrder = async () => {
    setPlacing(true);
    const result = await placeOrder();
    setPlacing(false);

    if (result.success) {
      showToast('🎉 Order placed successfully!', 'success');
      setTimeout(() => navigate('/orders'), 1500);
    } else {
      showToast(result.message || 'Failed to place order.', 'error');
    }
  };

  const deliveryCharge = cart.length > 0 ? (cartTotal > 4000 ? 0 : 99) : 0;
  const grandTotal = cartTotal + deliveryCharge / 83; // convert back to USD equivalent

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h1>🛒 Your Cart</h1>
        <div className="cart-empty">
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/">Start Shopping →</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>🛒 Shopping Cart ({cart.length} {cart.length === 1 ? 'item' : 'items'})</h1>

      <div className="cart-layout">
        {/* Cart Items */}
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.productId} className="cart-item">
              <img
                className="cart-item-image"
                src={item.image}
                alt={item.name}
                onError={(e) => { e.target.src = 'https://via.placeholder.com/80?text=No+Image'; }}
              />
              <div className="cart-item-details">
                <p className="cart-item-name">{item.name}</p>
                <p className="cart-item-category">{item.category}</p>
                <p className="cart-item-price">
                  ₹{(item.price * 83 * item.quantity).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  {item.quantity > 1 && (
                    <span style={{ fontSize: '0.78rem', color: '#888', marginLeft: 6 }}>
                      (₹{(item.price * 83).toFixed(0)} × {item.quantity})
                    </span>
                  )}
                </p>
                <div className="cart-item-controls">
                  <button
                    className="qty-btn"
                    onClick={() => handleQtyChange(item.productId.toString(), item.quantity - 1)}
                  >
                    −
                  </button>
                  <span className="qty-display">{item.quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => handleQtyChange(item.productId.toString(), item.quantity + 1)}
                  >
                    +
                  </button>
                  <button
                    className="btn-remove"
                    onClick={() => handleRemove(item.productId.toString())}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="order-summary">
          <h3>Order Summary</h3>

          <div className="summary-row">
            <span>Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
            <span>₹{(cartTotal * 83).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}</span>
          </div>
          <div className="summary-row">
            <span>Delivery</span>
            <span style={{ color: deliveryCharge === 0 ? '#007600' : 'inherit' }}>
              {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
            </span>
          </div>
          {deliveryCharge === 0 && (
            <p style={{ fontSize: '0.78rem', color: '#007600', marginBottom: 8 }}>
              ✅ You qualify for free delivery!
            </p>
          )}

          <div className="summary-total">
            <span>Total</span>
            <span>
              ₹{((cartTotal * 83) + deliveryCharge).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            </span>
          </div>

          <button
            className="btn-place-order"
            onClick={handlePlaceOrder}
            disabled={placing}
          >
            {placing ? 'Placing Order...' : '🛍️ Place Order'}
          </button>

          <p style={{ fontSize: '0.75rem', color: '#888', marginTop: 12, textAlign: 'center' }}>
            🔒 Secure checkout
          </p>
        </div>
      </div>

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

export default CartPage;
