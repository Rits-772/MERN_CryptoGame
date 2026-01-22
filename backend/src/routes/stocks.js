const express = require('express');
const { getSymbols, getQuote, getCandles } = require('../controllers/stocksController');

const router = express.Router();

router.get('/symbols', getSymbols);
router.get('/quote/:symbol', getQuote);
router.get('/candles/:symbol', getCandles);

module.exports = router;
