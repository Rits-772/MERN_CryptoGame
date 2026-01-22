const REWARDS_LIST = [
    {
        id: 'cash_small',
        name: '₹1,000 Bonus',
        desc: 'Redeem for ₹1,000 cash.',
        cost: 10,
        value: 1000,
        type: 'cash'
    },
    {
        id: 'cash_medium',
        name: '₹5,000 Bonus',
        desc: 'Redeem for ₹5,000 cash.',
        cost: 40,
        value: 5000,
        type: 'cash'
    },
    {
        id: 'cash_large',
        name: '₹25,000 Bonus',
        desc: 'Redeem for ₹25,000 cash.',
        cost: 150,
        value: 25000,
        type: 'cash'
    },
    {
        id: 'boost_double_profit',
        name: 'Double Profit Day',
        desc: 'Doubles your next day\'s profit! (One-time use)',
        cost: 40,
        type: 'boost'
    },
    {
        id: 'theme_neon',
        name: 'Neon Night Theme',
        desc: 'Unlock the exclusive Neon Night visual theme.',
        cost: 50,
        type: 'theme'
    },
    {
        id: 'badge_pro',
        name: 'Pro Trader Badge',
        desc: 'Display a "PRO" badge on your profile.',
        cost: 100,
        type: 'badge'
    }
];

module.exports = {
    REWARDS_LIST
};
