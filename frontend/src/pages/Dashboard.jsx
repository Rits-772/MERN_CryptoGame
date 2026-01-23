import LevelProgress from '../components/achievements/LevelProgress';
import DailyQuestCard from '../components/achievements/DailyQuestCard';

const Dashboard = () => {
    const { user } = useSelector((state) => state.auth);

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-2 mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
                <p className="text-[#9ca6ba]">Welcome back, <span className="text-primary font-semibold">{user?.username}</span></p>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Stats & Gamification */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Level Progress Banner */}
                    <LevelProgress points={user?.points} />

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-6 rounded-2xl bg-[#1b1f27]/60 border border-white/5 backdrop-blur-sm hover:bg-[#1b1f27]/80 transition-colors group">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-[#9ca6ba] text-sm font-medium">Net Worth</h3>
                                <span className="p-2 rounded-lg bg-green-500/10 text-green-500"><span className="material-symbols-outlined">attach_money</span></span>
                            </div>
                            <p className="text-2xl font-bold text-white group-hover:scale-105 transition-transform origin-left">₹{user?.cashBalance?.toLocaleString()}</p>
                            <p className="text-xs text-green-500 flex items-center gap-1 mt-1"><span className="material-symbols-outlined text-[14px]">trending_up</span> +2.5% today</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-[#1b1f27]/60 border border-white/5 backdrop-blur-sm hover:bg-[#1b1f27]/80 transition-colors group">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-[#9ca6ba] text-sm font-medium">Available Cash</h3>
                                <span className="p-2 rounded-lg bg-blue-500/10 text-blue-500"><span className="material-symbols-outlined">account_balance_wallet</span></span>
                            </div>
                            <p className="text-2xl font-bold text-white group-hover:scale-105 transition-transform origin-left">₹{user?.cashBalance?.toLocaleString()}</p>
                        </div>
                    </div>
                </div>

                {/* Right Column - Quests & Actions */}
                <div className="space-y-6">
                    <DailyQuestCard />
                    
                    {/* Quick Action */}
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 relative overflow-hidden group cursor-pointer">
                        <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        <div className="relative z-10">
                            <h3 className="text-white font-bold text-lg mb-1">Start Trading</h3>
                            <p className="text-blue-200 text-sm mb-4">Analyze the market and make your move.</p>
                            <button className="px-4 py-2 bg-white text-primary font-semibold rounded-lg text-sm shadow-lg">Go to Market</button>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Dashboard;
