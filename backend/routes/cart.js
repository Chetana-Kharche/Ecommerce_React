const express = require('express');
const router = express.Router();
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');

// All cart routes require authentication
router.use(authMiddleware);

// GET /api/cart - Get user's cart
router.get('/', async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: 'User not found.' });
    res.json(user.cart);
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// POST /api/cart/add - Add item to cart
router.post('/add', async (req, res) => {
  try {
    const { productId, name, price, image, category } = req.body;
    const user = await User.findById(req.userId);

    if (!user) return res.status(404).json({ message: 'User not found.' });

    // Check if item already in cart
    const existingItem = user.cart.find(
      item => item.productId.toString() === productId
    );

    if (existingItem) {
      // Increase quantity
      existingItem.quantity += 1;
    } else {
      // Add new item
      user.cart.push({ productId, name, price, image, category, quantity: 1 });
    }

    await user.save();
    res.json({ message: 'Item added to cart.', cart: user.cart });
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
});

// PUT /api/cart/update - Update item quantity
router.put('/update', async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const user = await User.findById(req.userId);

    if (!user) return res.status(404).json({ message: 'User not found.' });

    const item = user.cart.find(item => item.productId.toString() === productId);

    if (!item) return res.status(404).json({ message: 'Item not in cart.' });

    if (quantity <= 0) {
      // Remove item if quantity is 0 or less
      user.cart = user.cart.filter(item => item.productId.toString() !== productId);
    } else {
      item.quantity = quantity;
    }

    await user.save();
    res.json({ message: 'Cart updated.', cart: user.cart });
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// DELETE /api/cart/remove/:productId - Remove item from cart
router.delete('/remove/:productId', async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: 'User not found.' });

    user.cart = user.cart.filter(
      item => item.productId.toString() !== req.params.productId
    );

    await user.save();
    res.json({ message: 'Item removed from cart.', cart: user.cart });
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// DELETE /api/cart/clear - Clear entire cart
router.delete('/clear', async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: 'User not found.' });

    user.cart = [];
    await user.save();
    res.json({ message: 'Cart cleared.', cart: [] });
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;
