const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Achievement = require('../models/Achievement');
const Reward = require('../models/Reward');
const { AVAILABLE_REWARDS } = require('../utils/constants');

dotenv.config({ path: '../../.env' });

const achievementsData = [
    {
        id: 'first_trade',
        name: 'First Steps',
        desc: 'Complete your first trade',
        points: 50,
        condition: { type: 'count', metric: 'trades', value: 1 }
    },
    {
        id: 'portfolio_10k',
        name: 'Stacking Up',
        desc: 'Reach a portfolio value of ₹10,000',
        points: 100,
        condition: { type: 'value', metric: 'portfolio', value: 10000 }
    },
    {
        id: 'profit_streak_3',
        name: 'On a Roll',
        desc: 'Execute 3 profitable trades in a row',
        points: 200,
        condition: { type: 'streak', metric: 'profit', value: 3 }
    }
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');

        // Clear existing static data (optional, be careful in prod)
        // await Achievement.deleteMany({});
        // await Reward.deleteMany({});  <-- Usually rewards are in code constants or a separate Rewards collection for metadata. 
        // In our current design, 'Reward' model tracks USER ownership, not the catalog. 
        // The catalog is in constants.js. So we only need to seed Achievements for now if we store them in DB.
        // Let's assume we store Achievement definitions in DB for dynamic updates.

        await Achievement.deleteMany({});
        await Achievement.insertMany(achievementsData);
        console.log('Achievements Seeded');

        console.log('Seeding Complete');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();
