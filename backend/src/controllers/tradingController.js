const User = require('../models/User');
const Portfolio = require('../models/Portfolio');
const Transaction = require('../models/Transaction');
const { getStockQuote } = require('../services/stockService');
const { checkTradeAchievements, checkValueAchievements } = require('../services/achievementService');

// @desc    Buy a stock
// @route   POST /api/trading/buy
// @access  Private
exports.buyStock = async (req, res, next) => {
    try {
        const { symbol, quantity, name } = req.body;
        const qty = parseInt(quantity);

        if (!symbol || !qty || qty <= 0) {
            return res.status(400).json({ success: false, error: 'Invalid symbol or quantity' });
        }

        // Get current price
        const quote = await getStockQuote(symbol);
        const price = quote.currentPrice;
        const totalCost = price * qty;

        // Check user balance
        const user = await User.findById(req.user.id);
        if (user.cashBalance < totalCost) {
            return res.status(400).json({ success: false, error: 'Insufficient funds' });
        }

        // Update user balance
        user.cashBalance -= totalCost;
        await user.save();

        // Update or create portfolio entry
        let holding = await Portfolio.findOne({ userId: req.user.id, symbol: symbol.toUpperCase() });

        if (holding) {
            // Calculate new average buy price
            const totalQty = holding.quantity + qty;
            const newAveragePrice = ((holding.quantity * holding.buyPrice) + totalCost) / totalQty;
            
            holding.quantity = totalQty;
            holding.buyPrice = newAveragePrice;
            await holding.save();
        } else {
            holding = await Portfolio.create({
                userId: req.user.id,
                symbol: symbol.toUpperCase(),
                name: name || symbol, // Fallback to symbol if name not provided
                quantity: qty,
                buyPrice: price
            });
        }

        // Create transaction log
        await Transaction.create({
            userId: req.user.id,
            type: 'BUY',
            symbol: symbol.toUpperCase(),
            quantity: qty,
            price: price,
            total: totalCost
        });

        res.status(200).json({
            success: true,
            data: holding,
            message: `Successfully bought ${qty} shares of ${symbol}`
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Sell a stock
// @route   POST /api/trading/sell
// @access  Private
exports.sellStock = async (req, res, next) => {
    try {
        const { symbol, quantity } = req.body;
        const qty = parseInt(quantity);

        if (!symbol || !qty || qty <= 0) {
            return res.status(400).json({ success: false, error: 'Invalid symbol or quantity' });
        }

        // Check if user has enough shares
        const holding = await Portfolio.findOne({ userId: req.user.id, symbol: symbol.toUpperCase() });
        if (!holding || holding.quantity < qty) {
            return res.status(400).json({ success: false, error: 'Not enough shares to sell' });
        }

        // Get current price
        const quote = await getStockQuote(symbol);
        const price = quote.currentPrice;
        const totalRevenue = price * qty;

        // Update user balance
        const user = await User.findById(req.user.id);
        user.cashBalance += totalRevenue;
        await user.save();

        // Update or delete portfolio entry
        if (holding.quantity === qty) {
            await Portfolio.deleteOne({ _id: holding._id });
        } else {
            holding.quantity -= qty;
            await holding.save();
        }

        // Create transaction log
        await Transaction.create({
            userId: req.user.id,
            type: 'SELL',
            symbol: symbol.toUpperCase(),
            quantity: qty,
            price: price,
            total: totalRevenue
        });

        res.status(200).json({
            success: true,
            message: `Successfully sold ${qty} shares of ${symbol}`
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Get transaction history
// @route   GET /api/trading/history
// @access  Private
exports.getHistory = async (req, res, next) => {
    try {
        const transactions = await Transaction.find({ userId: req.user.id }).sort({ timestamp: -1 });
        res.status(200).json({
            success: true,
            count: transactions.length,
            data: transactions
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
