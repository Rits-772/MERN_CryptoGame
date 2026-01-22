const Transaction = require('../models/Transaction');
const Portfolio = require('../models/Portfolio');
const { getStockQuote } = require('../services/stockService');

// @desc    Get portfolio analytics
// @route   GET /api/analytics/portfolio
// @access  Private
exports.getPortfolioAnalytics = async (req, res, next) => {
    try {
        const portfolios = await Portfolio.find({ userId: req.user.id });
        const transactions = await Transaction.find({ userId: req.user.id });

        // Calculate asset allocation
        const allocation = portfolios.map(p => ({
            symbol: p.symbol,
            quantity: p.quantity,
            invested: p.buyPrice * p.quantity
        }));

        // Calculate total trades
        const totalTrades = transactions.length;
        const buyCount = transactions.filter(t => t.type === 'BUY').length;
        const sellCount = transactions.filter(t => t.type === 'SELL').length;

        // Calculate most traded stock
        const symbolCounts = {};
        transactions.forEach(t => {
            symbolCounts[t.symbol] = (symbolCounts[t.symbol] || 0) + 1;
        });
        const mostTraded = Object.entries(symbolCounts).sort((a,b) => b[1] - a[1])[0] || [null, 0];

        res.status(200).json({
            success: true,
            data: {
                allocation,
                stats: {
                    totalTrades,
                    buyCount,
                    sellCount,
                    mostTraded: {
                        symbol: mostTraded[0],
                        trades: mostTraded[1]
                    }
                }
            }
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
