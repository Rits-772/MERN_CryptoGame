const Achievement = require('../models/Achievement');
const { ACHIEVEMENTS_LIST } = require('../services/achievementService');

// @desc    Get all possible achievements
// @route   GET /api/achievements/list
// @access  Public
exports.getAchievementList = (req, res, next) => {
    // Convert object to array for easier consumption in frontend
    const achievements = Object.keys(ACHIEVEMENTS_LIST).map(key => ({
        id: key,
        ...ACHIEVEMENTS_LIST[key]
    }));

    res.status(200).json({
        success: true,
        data: achievements
    });
};

// @desc    Get user's unlocked achievements
// @route   GET /api/achievements/unlocked
// @access  Private
exports.getUnlockedAchievements = async (req, res, next) => {
    try {
        const unlocked = await Achievement.find({ userId: req.user.id });
        
        // Enrich unlocked data with full achievement details
        const enriched = unlocked.map(unlockedItem => {
            const details = ACHIEVEMENTS_LIST[unlockedItem.achievementId];
            return {
                ...unlockedItem._doc,
                name: details ? details.name : 'Unknown',
                desc: details ? details.desc : '',
                points: details ? details.points : 0
            };
        });

        res.status(200).json({
            success: true,
            count: enriched.length,
            data: enriched
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
