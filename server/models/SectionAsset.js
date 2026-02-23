const mongoose = require('mongoose');

const sectionAssetSchema = new mongoose.Schema(
    {
        section: {
            type: String,
            required: true,
            enum: ['about', 'shop', 'new-arrival'],
        },
        imageUrl: {
            type: String,
            required: true,
        },
        name: {
            type: String,
            required: false,
        },
        order: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('SectionAsset', sectionAssetSchema);
