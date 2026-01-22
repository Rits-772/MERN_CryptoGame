const express = require('express');
const {
    getRewards,
    getOwnedRewards,
    redeemReward,
    activateReward
} = require('../controllers/storeController');

const router = express.Router();

const { protect } = require('../middleware/auth');

// Public routes
router.get('/rewards', getRewards);

// Private routes
router.get('/owned', protect, getOwnedRewards);
router.post('/redeem', protect, redeemReward);
router.post('/activate', protect, activateReward);

module.exports = router;
