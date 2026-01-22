const Portfolio = require('../models/Portfolio');
const { getStockQuote } = require('../services/stockService');

// @desc    Get all user holdings
// @route   GET /api/portfolio
// @access  Private
exports.getPortfolios = async (req, res, next) => {
    try {
        const portfolios = await Portfolio.find({ userId: req.user.id });

        // Optionally fetch real-time prices for each holding to show current value
        const updatedPortfolios = await Promise.all(portfolios.map(async (holding) => {
            try {
                const quote = await getStockQuote(holding.symbol);
                const currentPrice = quote.currentPrice;
                const currentValue = currentPrice * holding.quantity;
                const unrealizedPL = currentValue - (holding.buyPrice * holding.quantity);
                const unrealizedPLPercentage = (unrealizedPL / (holding.buyPrice * holding.quantity)) * 100;

                return {
                    ...holding._doc,
                    currentPrice,
                    currentValue,
                    unrealizedPL,
                    unrealizedPLPercentage
                };
            } catch (err) {
                return {
                    ...holding._doc,
                    currentPrice: null,
                    error: 'Could not fetch real-time price'
                };
            }
        }));

        res.status(200).json({
            success: true,
            count: updatedPortfolios.length,
            data: updatedPortfolios
        });
    } catch (err) {
        res.status(400).json({
            success: false,
            error: err.message
        });
    }
};

// @desc    Get portfolio summary (total value, etc.)
// @route   GET /api/portfolio/summary
// @access  Private
exports.getPortfolioSummary = async (req, res, next) => {
    try {
        const portfolios = await Portfolio.find({ userId: req.user.id });
        
        let totalInvested = 0;
        let currentTotalValue = 0;

        await Promise.all(portfolios.map(async (holding) => {
            totalInvested += holding.buyPrice * holding.quantity;
            try {
                const quote = await getStockQuote(holding.symbol);
                currentTotalValue += quote.currentPrice * holding.quantity;
            } catch (err) {
                currentTotalValue += holding.buyPrice * holding.quantity; // Fallback to buy price if API fails
            }
        }));

        res.status(200).json({
            success: true,
            data: {
                cashBalance: req.user.cashBalance,
                totalInvested,
                currentTotalValue,
                netWorth: req.user.cashBalance + currentTotalValue,
                totalPL: currentTotalValue - totalInvested,
                totalPLPercentage: totalInvested > 0 ? ((currentTotalValue - totalInvested) / totalInvested) * 100 : 0
            }
        });
    } catch (err) {
        res.status(400).json({
            success: false,
            error: err.message
        });
    }
};
