const Achievement = require('../models/Achievement');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const Portfolio = require('../models/Portfolio');

const ACHIEVEMENTS_LIST = {
    'first_trade': { name: 'Rookie Trader', points: 10, desc: 'Complete your first trade' },
    'portfolio_10k': { name: 'Five Figure Club', points: 10, desc: 'Portfolio value reached 10,000' },
    'portfolio_50k': { name: 'Upper Middle Class', points: 25, desc: 'Portfolio value reached 50,000' },
    'portfolio_1lakh': { name: 'The Lakhpati', points: 50, desc: 'Portfolio value reached 1,00,000' },
    'portfolio_5lakh': { name: 'Halfway to a Million', points: 100, desc: 'Portfolio value reached 5,00,000' },
    'ten_trades': { name: 'Active Trader', points: 20, desc: 'Complete 10 trades' },
    'twentyfive_trades': { name: 'Veteran Trader', points: 50, desc: 'Complete 25 trades' },
    'fifty_trades': { name: 'Market Regular', points: 100, desc: 'Complete 50 trades' },
    'first_sell': { name: 'Taking Profits', points: 10, desc: 'Complete your first sell' },
    'diversified': { name: 'Don\'t Put All Eggs in One Basket', points: 30, desc: 'Own 5 or more different stocks' },
};

const checkAndUnlock = async (userId, achievementId) => {
    try {
        // Check if already unlocked
        const existing = await Achievement.findOne({ userId, achievementId });
        if (existing) return false;

        const achievementDef = ACHIEVEMENTS_LIST[achievementId];
        if (!achievementDef) return false;

        // Unlock
        await Achievement.create({
            userId,
            achievementId,
            pointsAwarded: achievementDef.points
        });

        // Award points to user
        await User.findByIdAndUpdate(userId, {
            $inc: { points: achievementDef.points }
        });

        return true;
    } catch (err) {
        console.error(`Achievement Error: ${err.message}`);
        return false;
    }
};

const checkTradeAchievements = async (userId) => {
    const transactionCount = await Transaction.countDocuments({ userId });
    
    if (transactionCount >= 1) await checkAndUnlock(userId, 'first_trade');
    if (transactionCount >= 10) await checkAndUnlock(userId, 'ten_trades');
    if (transactionCount >= 25) await checkAndUnlock(userId, 'twentyfive_trades');
    if (transactionCount >= 50) await checkAndUnlock(userId, 'fifty_trades');

    const sellCount = await Transaction.countDocuments({ userId, type: 'SELL' });
    if (sellCount >= 1) await checkAndUnlock(userId, 'first_sell');

    const uniqueStocks = await Portfolio.countDocuments({ userId });
    if (uniqueStocks >= 5) await checkAndUnlock(userId, 'diversified');
};

const checkValueAchievements = async (userId, totalValue) => {
    if (totalValue >= 500000) await checkAndUnlock(userId, 'portfolio_5lakh');
    else if (totalValue >= 100000) await checkAndUnlock(userId, 'portfolio_1lakh');
    else if (totalValue >= 50000) await checkAndUnlock(userId, 'portfolio_50k');
    else if (totalValue >= 10000) await checkAndUnlock(userId, 'portfolio_10k');
};

module.exports = {
    checkAndUnlock,
    checkTradeAchievements,
    checkValueAchievements,
    ACHIEVEMENTS_LIST
};
