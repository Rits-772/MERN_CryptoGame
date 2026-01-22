const mongoose = require('mongoose');

const achievementSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    achievementId: {
        type: String,
        required: true
    },
    unlockedAt: {
        type: Date,
        default: Date.now
    },
    pointsAwarded: {
        type: Number,
        default: 0
    }
});

// Ensure a user can only unlock a specific achievement once
achievementSchema.index({ userId: 1, achievementId: 1 }, { unique: true });

module.exports = mongoose.model('Achievement', achievementSchema);
