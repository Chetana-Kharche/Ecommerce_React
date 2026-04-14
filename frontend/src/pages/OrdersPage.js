import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get('/api/orders');
        setOrders(res.data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'long', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  };

  if (loading) return <div className="loading">Loading orders...</div>;

  return (
    <div className="orders-page">
      <h1>📦 My Orders</h1>

      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#565959' }}>
          <p style={{ fontSize: '1.2rem', marginBottom: 12 }}>You haven't placed any orders yet.</p>
          <Link
            to="/"
            style={{
              display: 'inline-block', background: '#ff9900', color: '#131921',
              padding: '10px 24px', borderRadius: 6, fontWeight: 700
            }}
          >
            Start Shopping →
          </Link>
        </div>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="order-card">
            {/* Order Header */}
            <div className="order-header">
              <div className="order-meta">
                <div><strong>Order ID:</strong> #{order._id.slice(-8).toUpperCase()}</div>
                <div style={{ marginTop: 4 }}><strong>Date:</strong> {formatDate(order.date)}</div>
              </div>
              <span className="order-status">✅ {order.status}</span>
            </div>

            {/* Order Items */}
            <div className="order-items-list">
              {order.items.map((item, index) => (
                <div key={index} className="order-item-row">
                  <img
                    className="order-item-img"
                    src={item.image}
                    alt={item.name}
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/50?text=N/A'; }}
                  />
                  <div className="order-item-info">
                    <p>{item.name}</p>
                    <span>{item.category} · Qty: {item.quantity}</span>
                  </div>
                  <div className="order-item-price">
                    ₹{(item.price * 83 * item.quantity).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  </div>
                </div>
              ))}
            </div>

            {/* Order Footer */}
            <div className="order-footer">
              Order Total: ₹{(order.total * 83).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default OrdersPage;
