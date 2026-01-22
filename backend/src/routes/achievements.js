const express = require('express');
const { getAchievementList, getUnlockedAchievements } = require('../controllers/achievementsController');

const router = express.Router();

const { protect } = require('../middleware/auth');

// Public routes
router.get('/list', getAchievementList);

// Private routes
router.get('/unlocked', protect, getUnlockedAchievements);

module.exports = router;
