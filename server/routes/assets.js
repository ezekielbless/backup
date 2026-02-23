const express = require('express');
const router = express.Router();
const SectionAsset = require('../models/SectionAsset');

// Get all assets for a section
router.get('/:section', async (req, res) => {
    try {
        const assets = await SectionAsset.find({ section: req.params.section }).sort('order');
        res.status(200).json({
            success: true,
            data: assets,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
});

// Add a new asset
router.post('/', async (req, res) => {
    try {
        const asset = await SectionAsset.create(req.body);
        res.status(201).json({
            success: true,
            data: asset,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
});

// Update an asset (name, imageUrl, order)
router.put('/:id', async (req, res) => {
    try {
        const asset = await SectionAsset.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!asset) {
            return res.status(404).json({
                success: false,
                message: 'Asset not found',
            });
        }
        res.status(200).json({
            success: true,
            data: asset,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
});

// Delete an asset
router.delete('/:id', async (req, res) => {
    try {
        const asset = await SectionAsset.findByIdAndDelete(req.params.id);
        if (!asset) {
            return res.status(404).json({
                success: false,
                message: 'Asset not found',
            });
        }
        res.status(200).json({
            success: true,
            message: 'Asset deleted successfully',
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
});

module.exports = router;
