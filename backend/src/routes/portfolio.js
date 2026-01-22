const express = require('express');
const { getPortfolios, getPortfolioSummary } = require('../controllers/portfolioController');

const router = express.Router();

const { protect } = require('../middleware/auth');

router.use(protect); // All portfolio routes are protected

router.get('/', getPortfolios);
router.get('/summary', getPortfolioSummary);

module.exports = router;
