const express = require('express');
const { buyStock, sellStock, getHistory } = require('../controllers/tradingController');

const router = express.Router();

const { protect } = require('../middleware/auth');

router.use(protect); // All trading routes are protected

router.post('/buy', buyStock);
router.post('/sell', sellStock);
router.get('/history', getHistory);

module.exports = router;
