const mongoose = require('mongoose');

const measurementsSchema = new mongoose.Schema({
    chest: { type: String, default: '' },
    waist: { type: String, default: '' },
    hip: { type: String, default: '' },
    length: { type: String, default: '' },
}, { _id: false });

const customOrderSchema = new mongoose.Schema({
    designId: {
        type: String, // Keeping it simple for UI integration (could be ObjectId if linking to a specific Product model)
    },
    designTitle: {
        type: String,
        required: true,
    },
    customerName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
    },
    selectedColor: {
        type: String,
        default: '',
    },
    size: {
        type: String,
        required: true,
    },
    fabricType: {
        type: String,
        default: '',
    },
    measurements: measurementsSchema,
    customNotes: {
        type: String,
        default: '',
    },
    referenceImageURL: {
        type: String, // Optional URL for the uploaded design inspiration
        default: '',
    },
    status: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected'],
        default: 'Pending',
    },
    adminResponse: {
        type: String,
        default: '',
    },
}, { timestamps: true });

module.exports = mongoose.model('CustomOrder', customOrderSchema);
