import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import DashboardLayout from '../components/layout/DashboardLayout';
import api from '../services/api';
import { loadUser } from '../store/slices/authSlice';

const StorePage = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const [rewards, setRewards] = useState([]);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        const fetchRewards = async () => {
            try {
                const res = await api.get('/store/rewards');
                setRewards(res.data.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchRewards();
    }, []);

    const handleRedeem = async (rewardId) => {
        try {
            const res = await api.post('/store/redeem', { rewardId });
            setMessage({ type: 'success', text: res.data.message });
            dispatch(loadUser()); // Refresh points/balance
            setTimeout(() => setMessage(null), 3000);
        } catch (err) {
             setMessage({ type: 'error', text: err.response?.data?.error || 'Redemption failed' });
             setTimeout(() => setMessage(null), 3000);
        }
    };

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-2 mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Rewards Store</h1>
                <p className="text-[#9ca6ba]">Spend your hard-earned XP on boosts and cash.</p>
            </div>

            {/* User Points Banner */}
            <div className="bg-gradient-to-r from-purple-900/40 to-primary/40 rounded-2xl p-8 mb-8 border border-white/10 relative overflow-hidden">
                <div className="relative z-10 flex items-center justify-between">
                    <div>
                        <p className="text-purple-200 text-sm font-bold uppercase tracking-wider mb-1">Available Balance</p>
                        <h2 className="text-4xl font-bold text-white flex items-center gap-2">
                             {user?.points} <span className="text-lg text-purple-300 font-normal">XP</span>
                        </h2>
                    </div>
                    <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md">
                         <span className="material-symbols-outlined text-3xl text-white">shopping_bag</span>
                    </div>
                </div>
            </div>

            {/* Message Toast */}
            {message && (
                <div className={`fixed top-8 right-8 z-50 px-6 py-4 rounded-xl shadow-lg border backdrop-blur-xl animate-float ${
                    message.type === 'success' ? 'bg-green-500/20 border-green-500/30 text-green-400' : 'bg-red-500/20 border-red-500/30 text-red-400'
                }`}>
                    {message.text}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rewards.map((item) => (
                    <div key={item.id} className="p-6 rounded-2xl bg-[#1b1f27]/60 border border-white/5 backdrop-blur-sm hover:border-primary/50 transition-colors group relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-3 rounded-xl ${item.type === 'cash' ? 'bg-green-500/10 text-green-500' : 'bg-purple-500/10 text-purple-500'}`}>
                                    <span className="material-symbols-outlined text-2xl">
                                        {item.type === 'cash' ? 'savings' : item.type === 'boost' ? 'bolt' : 'palette'}
                                    </span>
                                </div>
                                <span className="font-mono font-bold text-white bg-white/5 px-3 py-1 rounded-lg">
                                    {item.cost} XP
                                </span>
                            </div>
                            
                            <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                            <p className="text-[#9ca6ba] text-sm mb-6 min-h-[40px]">{item.desc}</p>
                            
                            <button
                                onClick={() => handleRedeem(item.id)}
                                disabled={user?.points < item.cost}
                                className={`w-full py-3 rounded-xl font-bold transition-all ${
                                    user?.points >= item.cost 
                                    ? 'bg-primary hover:bg-primary-dark text-white shadow-lg shadow-primary/20' 
                                    : 'bg-[#282e39] text-[#9ca6ba] cursor-not-allowed'
                                }`}
                            >
                                Redeem
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </DashboardLayout>
    );
};

export default StorePage;
