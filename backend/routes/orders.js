const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware);

// POST /api/orders/place - Place an order (moves cart to orders)
router.post('/place', async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: 'User not found.' });

    if (!user.cart || user.cart.length === 0) {
      return res.status(400).json({ message: 'Cart is empty. Cannot place order.' });
    }

    // Calculate total
    const total = user.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Create order
    const order = new Order({
      userId: req.userId,
      items: user.cart,
      total: parseFloat(total.toFixed(2)),
      status: 'Confirmed'
    });

    await order.save();

    // Clear the user's cart after placing order
    user.cart = [];
    await user.save();

    res.status(201).json({
      message: 'Order placed successfully!',
      order
    });
  } catch (error) {
    console.error('Place order error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
});

// GET /api/orders - Get all orders for the logged-in user
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;
