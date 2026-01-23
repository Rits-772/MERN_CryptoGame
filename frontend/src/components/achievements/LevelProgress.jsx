import React from 'react';
import { motion } from 'framer-motion';

const LevelProgress = ({ points = 0 }) => {
    // Simple logic: Level = points / 1000 + 1
    const level = Math.floor(points / 1000) + 1;
    const nextLevelPoints = level * 1000;
    const progress = ((points % 1000) / 1000) * 100;

    return (
        <div className="relative p-6 rounded-2xl bg-gradient-to-br from-[#1b1f27]/80 to-[#1b1f27]/40 border border-white/5 backdrop-blur-sm overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-6xl text-primary">military_tech</span>
            </div>

            <div className="flex items-center justify-between mb-4 relative z-10">
                <div>
                    <h3 className="text-[#9ca6ba] text-sm font-medium">Current Level</h3>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                            Lvl {level}
                        </span>
                        <span className="text-xs text-primary font-semibold px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20">
                            Trader
                        </span>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-xs text-[#9ca6ba]">Next Level</p>
                    <p className="text-white font-mono text-sm">{points} / {nextLevelPoints} XP</p>
                </div>
            </div>

            {/* Progress Bar Container */}
            <div className="h-3 w-full bg-[#111318] rounded-full overflow-hidden border border-white/5 relative">
                {/* Glow effect behind the bar */}
                <motion.div 
                    className="absolute top-0 left-0 h-full bg-primary/50 blur-[6px]"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                />
                
                {/* Actual Progress Bar */}
                <motion.div
                    className="h-full bg-gradient-to-r from-primary to-blue-400 relative"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                >
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] animate-[shimmer_2s_infinite]"></div>
                </motion.div>
            </div>
            
            <p className="mt-3 text-xs text-[#9ca6ba] italic">
                {1000 - (points % 1000)} XP needed for Level {level + 1}
            </p>
        </div>
    );
};

export default LevelProgress;
