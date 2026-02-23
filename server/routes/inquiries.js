const express = require('express');
const router = express.Router();
const Inquiry = require('../models/Inquiry');

// Get all inquiries
router.get('/', async (req, res) => {
    try {
        const inquiries = await Inquiry.find().sort({ createdAt: -1 });
        res.json({ success: true, count: inquiries.length, data: inquiries });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
});

// Get single inquiry
router.get('/:id', async (req, res) => {
    try {
        const inquiry = await Inquiry.findById(req.params.id);
        if (!inquiry) return res.status(404).json({ success: false, error: 'Inquiry not found' });
        res.json({ success: true, data: inquiry });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
});

// Create new inquiry
router.post('/', async (req, res) => {
    try {
        const inquiry = await Inquiry.create(req.body);
        res.status(201).json({ success: true, data: inquiry });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
});

// Update inquiry (e.g., status)
router.put('/:id', async (req, res) => {
    try {
        const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!inquiry) return res.status(404).json({ success: false, error: 'Inquiry not found' });
        res.json({ success: true, data: inquiry });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
});

// Delete inquiry
router.delete('/:id', async (req, res) => {
    try {
        const inquiry = await Inquiry.findByIdAndDelete(req.params.id);
        if (!inquiry) return res.status(404).json({ success: false, error: 'Inquiry not found' });
        res.json({ success: true, data: {} });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
});

module.exports = router;
