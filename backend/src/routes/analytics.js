const express = require('express');
const { getPortfolioAnalytics } = require('../controllers/analyticsController');

const router = express.Router();

const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/portfolio', getPortfolioAnalytics);

module.exports = router;
