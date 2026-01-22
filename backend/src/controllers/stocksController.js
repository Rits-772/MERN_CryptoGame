const { getStockQuote, getStockSymbols, getStockCandles } = require('../services/stockService');

// @desc    Get all available stock symbols
// @route   GET /api/stocks/symbols
// @access  Public
exports.getSymbols = async (req, res, next) => {
    try {
        const symbols = await getStockSymbols();
        res.status(200).json({
            success: true,
            count: symbols.length,
            data: symbols.slice(0, 100) // Limiting to top 100 for now to keep response size sane
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Get stock quote
// @route   GET /api/stocks/quote/:symbol
// @access  Public
exports.getQuote = async (req, res, next) => {
    try {
        const quote = await getStockQuote(req.params.symbol);
        res.status(200).json({
            success: true,
            data: quote
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Get stock candlestick data
// @route   GET /api/stocks/candles/:symbol
// @access  Public
exports.getCandles = async (req, res, next) => {
    try {
        const { resolution, from, to } = req.query;
        const candles = await getStockCandles(
            req.params.symbol,
            resolution || 'D',
            from || Math.floor(Date.now() / 1000) - (30 * 24 * 60 * 60), // Default to last 30 days
            to || Math.floor(Date.now() / 1000)
        );
        res.status(200).json({
            success: true,
            data: candles
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
