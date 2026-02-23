const express = require('express');
const router = express.Router();
const CustomOrder = require('../models/CustomOrder');

// GET all custom orders
router.get('/', async (req, res) => {
    try {
        const orders = await CustomOrder.find().sort({ createdAt: -1 });
        res.json({ success: true, count: orders.length, data: orders });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
});

// GET specific custom order by ID
router.get('/:id', async (req, res) => {
    try {
        const order = await CustomOrder.findById(req.params.id);
        if (!order) return res.status(404).json({ success: false, error: 'Custom Order not found' });
        res.json({ success: true, data: order });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
});

// POST a new custom order
router.post('/', async (req, res) => {
    try {
        const order = await CustomOrder.create(req.body);
        res.status(201).json({ success: true, data: order });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
});

// PATCH update status of a custom order
router.patch('/:id/status', async (req, res) => {
    try {
        const { status, adminResponse } = req.body;
        let allowedUpdates = {};
        if (status) allowedUpdates.status = status;
        if (adminResponse !== undefined) allowedUpdates.adminResponse = adminResponse;

        const order = await CustomOrder.findByIdAndUpdate(
            req.params.id,
            allowedUpdates,
            { new: true, runValidators: true }
        );

        if (!order) return res.status(404).json({ success: false, error: 'Custom Order not found' });

        res.json({ success: true, data: order });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
});

// DELETE a custom order (Bonus useful for admin cleanup)
router.delete('/:id', async (req, res) => {
    try {
        const order = await CustomOrder.findByIdAndDelete(req.params.id);
        if (!order) return res.status(404).json({ success: false, error: 'Custom Order not found' });
        res.json({ success: true, data: {} });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
});

module.exports = router;
