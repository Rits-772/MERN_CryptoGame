const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    symbol: {
        type: String,
        required: [true, 'Please add a stock symbol'],
        uppercase: true,
        trim: true
    },
    name: {
        type: String,
        required: [true, 'Please add a stock name']
    },
    quantity: {
        type: Number,
        required: [true, 'Please add quantity'],
        min: [0, 'Quantity cannot be negative']
    },
    buyPrice: {
        type: Number,
        required: [true, 'Please add buy price']
    },
    buyDate: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Prevent user from having duplicate entries for the same stock symbol
// We will update the existing entry instead of creating a new one in the controller
portfolioSchema.index({ userId: 1, symbol: 1 }, { unique: true });

module.exports = mongoose.model('Portfolio', portfolioSchema);
