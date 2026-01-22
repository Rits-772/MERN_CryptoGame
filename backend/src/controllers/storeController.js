const User = require('../models/User');
const Reward = require('../models/Reward');
const { REWARDS_LIST } = require('../utils/constants');

// @desc    Get all available rewards
// @route   GET /api/store/rewards
// @access  Public
exports.getRewards = (req, res, next) => {
    res.status(200).json({
        success: true,
        count: REWARDS_LIST.length,
        data: REWARDS_LIST
    });
};

// @desc    Get user owned rewards
// @route   GET /api/store/owned
// @access  Private
exports.getOwnedRewards = async (req, res, next) => {
    try {
        const rewards = await Reward.find({ userId: req.user.id });
        res.status(200).json({
            success: true,
            count: rewards.length,
            data: rewards
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Redeem a reward
// @route   POST /api/store/redeem
// @access  Private
exports.redeemReward = async (req, res, next) => {
    try {
        const { rewardId } = req.body;

        const rewardDef = REWARDS_LIST.find(r => r.id === rewardId);
        if (!rewardDef) {
            return res.status(404).json({ success: false, error: 'Reward not found' });
        }

        // Check user points
        const user = await User.findById(req.user.id);
        if (user.points < rewardDef.cost) {
            return res.status(400).json({ success: false, error: 'Not enough points' });
        }

        // Deduct points
        user.points -= rewardDef.cost;

        // Special handling for cash rewards (instant activation)
        if (rewardDef.type === 'cash') {
            user.cashBalance += rewardDef.value;
            await user.save();
            
            await Reward.create({
                userId: req.user.id,
                rewardId: rewardDef.id,
                type: rewardDef.type,
                status: 'used',
                activatedAt: Date.now()
            });
        } else {
            await user.save();
            await Reward.create({
                userId: req.user.id,
                rewardId: rewardDef.id,
                type: rewardDef.type,
                status: 'owned'
            });
        }

        res.status(200).json({
            success: true,
            message: `Successfully redeemed ${rewardDef.name}`
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Activate a reward (e.g., boost)
// @route   POST /api/store/activate
// @access  Private
exports.activateReward = async (req, res, next) => {
    try {
        const { id } = req.body; // Reward DB ID
        
        const reward = await Reward.findOne({ _id: id, userId: req.user.id });
        if (!reward) {
            return res.status(404).json({ success: false, error: 'Reward not found' });
        }

        if (reward.status !== 'owned') {
            return res.status(400).json({ success: false, error: 'Reward already activated or used' });
        }

        reward.status = 'active';
        reward.activatedAt = Date.now();
        
        // Handle expiration for boosts (e.g., 24 hours)
        if (reward.type === 'boost') {
            reward.expiresAt = Date.now() + 24 * 60 * 60 * 1000;
        }

        await reward.save();

        res.status(200).json({
            success: true,
            data: reward
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
