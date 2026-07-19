const express = require('express');
const { readData, writeData, nextId } = require('../utils/db');
const { authenticate, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// POST /api/orders — place an order from the cart
router.post('/', authenticate, (req, res) => {
  const { items, shipping } = req.body;

  if (!items || !items.length) {
    return res.status(400).json({ message: 'Your cart is empty.' });
  }
  if (!shipping || !shipping.fullName || !shipping.address || !shipping.city || !shipping.zip) {
    return res.status(400).json({ message: 'Complete shipping details are required.' });
  }

  const products = readData('products');
  let subtotal = 0;
  const lineItems = [];

  for (const item of items) {
    const product = products.find((p) => p.id === item.productId);
    if (!product) {
      return res.status(404).json({ message: `Product ${item.productId} no longer exists.` });
    }
    if (item.quantity > product.stock) {
      return res.status(409).json({ message: `Only ${product.stock} left of ${product.name}.` });
    }
    const unitPrice = product.salePrice ?? product.price;
    subtotal += unitPrice * item.quantity;
    lineItems.push({
      productId: product.id,
      name: product.name,
      image: product.bgColor,
      size: item.size,
      quantity: item.quantity,
      unitPrice,
    });

    product.stock -= item.quantity;
  }
  writeData('products', products);

  const shippingFee = subtotal >= 150 ? 0 : 9.99;
  const tax = Number((subtotal * 0.07).toFixed(2));
  const total = Number((subtotal + shippingFee + tax).toFixed(2));

  const orders = readData('orders');
  const order = {
    id: nextId(orders),
    userId: req.user.id,
    items: lineItems,
    shipping,
    subtotal: Number(subtotal.toFixed(2)),
    shippingFee,
    tax,
    total,
    status: 'confirmed',
    placedAt: new Date().toISOString(),
  };

  orders.push(order);
  writeData('orders', orders);
  res.status(201).json({ order });
});

// GET /api/orders — the logged-in user's own orders
router.get('/', authenticate, (req, res) => {
  const orders = readData('orders')
    .filter((o) => o.userId === req.user.id)
    .sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt));
  res.json({ orders });
});

// GET /api/orders/all — admin: every order in the system
router.get('/all', authenticate, requireAdmin, (req, res) => {
  const orders = readData('orders').sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt));
  res.json({ orders });
});

module.exports = router;
