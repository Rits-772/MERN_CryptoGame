import React from 'react';
import { motion } from 'framer-motion';

const DailyQuestCard = () => {
    return (
        <div className="relative p-6 rounded-2xl bg-[#1b1f27]/60 border border-white/5 backdrop-blur-sm overflow-hidden group hover:border-primary/30 transition-colors">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">
                        <span className="material-symbols-outlined">emoji_events</span>
                    </div>
                    <div>
                        <h3 className="text-white text-sm font-semibold">Daily Quest</h3>
                        <p className="text-[#9ca6ba] text-xs">Expires in 4h 32m</p>
                    </div>
                </div>
                <div className="text-right">
                    <span className="text-xs uppercase font-bold text-success tracking-wider bg-success/10 px-2 py-1 rounded">Active</span>
                </div>
            </div>

            <div className="space-y-3">
                <p className="text-sm text-gray-300">Execute 3 profitable trades today.</p>
                
                {/* Progress */}
                <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                        <span className="text-[#9ca6ba]">Progress</span>
                        <span className="text-white font-mono">1 / 3</span>
                    </div>
                    <div className="h-2 w-full bg-[#111318] rounded-full overflow-hidden">
                        <motion.div 
                            className="h-full bg-yellow-500"
                            initial={{ width: 0 }}
                            animate={{ width: '33%' }}
                        />
                    </div>
                </div>

                <div className="pt-2 flex items-center gap-2">
                    <span className="text-xs text-[#9ca6ba]">Reward:</span>
                    <span className="text-sm font-bold text-yellow-400 flex items-center gap-1">
                        50 XP 
                        <span className="w-1 h-1 rounded-full bg-current"></span>
                        ₹500
                    </span>
                </div>
            </div>
        </div>
    );
};

export default DailyQuestCard;
