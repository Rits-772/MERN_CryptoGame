const mongoose = require('mongoose');

const rewardSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    rewardId: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['cash', 'badge', 'boost', 'theme', 'analytics'],
        required: true
    },
    status: {
        type: String,
        enum: ['owned', 'active', 'used'],
        default: 'owned'
    },
    ownedAt: {
        type: Date,
        default: Date.now
    },
    activatedAt: {
        type: Date
    },
    expiresAt: {
        type: Date
    }
});

module.exports = mongoose.model('Reward', rewardSchema);
