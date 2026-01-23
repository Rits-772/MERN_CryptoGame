import React, { useEffect, useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import api from '../services/api';

const AchievementsPage = () => {
    const [achievements, setAchievements] = useState([]);
    const [unlocked, setUnlocked] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const listRes = await api.get('/achievements/list');
                const unlockedRes = await api.get('/achievements/unlocked');
                setAchievements(listRes.data.data);
                setUnlocked(unlockedRes.data.data.map(u => u.achievementId));
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, []);

    return (
        <DashboardLayout>
             <div className="flex flex-col gap-2 mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Achievements</h1>
                <p className="text-[#9ca6ba]">Your hall of fame. Unlock badges by mastering the market.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {achievements.map((achievement) => {
                    const isUnlocked = unlocked.includes(achievement.id);
                    return (
                        <div 
                            key={achievement.id} 
                            className={`p-6 rounded-2xl border transition-all ${
                                isUnlocked 
                                    ? 'bg-[#1b1f27]/60 border-primary/30 shadow-[0_0_20px_rgba(37,106,244,0.1)]' 
                                    : 'bg-[#1b1f27]/30 border-white/5 opacity-60 grayscale'
                            }`}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`p-3 rounded-xl ${isUnlocked ? 'bg-primary/20 text-primary' : 'bg-white/5 text-[#9ca6ba]'}`}>
                                    <span className="material-symbols-outlined text-3xl">
                                        {isUnlocked ? 'emoji_events' : 'lock'}
                                    </span>
                                </div>
                                {isUnlocked && (
                                    <span className="px-2 py-1 bg-green-500/10 text-green-500 text-xs font-bold rounded uppercase tracking-wider">Unlocked</span>
                                )}
                            </div>
                            
                            <h3 className={`text-lg font-bold mb-2 ${isUnlocked ? 'text-white' : 'text-[#9ca6ba]'}`}>
                                {achievement.name}
                            </h3>
                            <p className="text-[#9ca6ba] text-sm mb-4 min-h-[40px]">
                                {achievement.desc}
                            </p>
                            
                            <div className="flex items-center gap-2 text-xs font-mono text-white/50 border-t border-white/5 pt-4">
                                <span className="text-warning font-bold">+{achievement.points} XP</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </DashboardLayout>
    );
};

export default AchievementsPage;
