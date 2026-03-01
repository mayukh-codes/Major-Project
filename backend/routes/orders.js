const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { protect } = require('../middleware/authMiddleware');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
router.post('/', protect, async (req, res) => {
    const {
        orderItems,
        totalPrice,
    } = req.body;

    if (orderItems && orderItems.length === 0) {
        res.status(400).send('No order items');
        return;
    } else {
        const order = new Order({
            user: req.user._id,
            orderItems,
            totalPrice,
        });

        const createdOrder = await order.save();
        res.status(201).json(createdOrder);
    }
});

// @desc    Update order to paid
// @route   POST /api/orders/verify-payment
// @access  Private
router.post('/verify-payment', protect, async (req, res) => {
    const { orderId, paymentResult } = req.body;
    const order = await Order.findById(orderId);

    if (order) {
        order.isPaid = true;
        order.paidAt = Date.now();
        order.paymentResult = paymentResult;

        const updatedOrder = await order.save();
        res.json(updatedOrder);
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
});

module.exports = router;
