import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DashboardLayout from '../components/layout/DashboardLayout';
import { fetchPortfolio } from '../store/slices/portfolioSlice';

const PortfolioPage = () => {
    const dispatch = useDispatch();
    const { holdings, loading, error } = useSelector((state) => state.portfolio);
    const { user } = useSelector((state) => state.auth);

    useEffect(() => {
        dispatch(fetchPortfolio());
    }, [dispatch]);

    // Calculate totals
    const totalInvested = holdings.reduce((acc, curr) => acc + (curr.buyPrice * curr.quantity), 0);
    const currentValue = holdings.reduce((acc, curr) => acc + (curr.currentValue || (curr.buyPrice * curr.quantity)), 0);
    const totalPL = currentValue - totalInvested;
    const totalPLPercentage = totalInvested > 0 ? (totalPL / totalInvested) * 100 : 0;

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-2 mb-8">
                <h1 className="text-3xl font-bold tracking-tight">My Portfolio</h1>
                <p className="text-[#9ca6ba]">Track your asset performance and growth.</p>
            </div>

            {/* detailed stats row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="p-6 rounded-2xl bg-[#1b1f27]/60 border border-white/5 backdrop-blur-sm relative overflow-hidden group">
                    <div className="relative z-10">
                        <p className="text-[#9ca6ba] text-sm font-medium mb-1">Total Portfolio Value</p>
                        <h2 className="text-3xl font-bold text-white">₹{currentValue.toLocaleString()}</h2>
                    </div>
                    <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-primary/10 to-transparent"></div>
                </div>

                <div className="p-6 rounded-2xl bg-[#1b1f27]/60 border border-white/5 backdrop-blur-sm relative overflow-hidden group">
                    <div className="relative z-10">
                        <p className="text-[#9ca6ba] text-sm font-medium mb-1">Total Invested</p>
                        <h2 className="text-3xl font-bold text-white">₹{totalInvested.toLocaleString()}</h2>
                    </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#1b1f27]/60 border border-white/5 backdrop-blur-sm relative overflow-hidden group">
                    <div className="relative z-10">
                        <p className="text-[#9ca6ba] text-sm font-medium mb-1">Total P/L</p>
                        <div className="flex items-baseline gap-2">
                             <h2 className={`text-3xl font-bold ${totalPL >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                {totalPL >= 0 ? '+' : ''}₹{Math.abs(totalPL).toLocaleString()}
                            </h2>
                            <span className={`text-sm font-semibold px-2 py-0.5 rounded-full ${totalPL >= 0 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                                {totalPLPercentage.toFixed(2)}%
                            </span>
                        </div>
                       
                    </div>
                </div>
            </div>

            {/* Holdings Table */}
            <div className="bg-[#1b1f27]/60 border border-white/5 backdrop-blur-xl rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-white/5">
                    <h3 className="text-lg font-bold text-white">Current Holdings</h3>
                </div>
                
                {loading ? (
                     <div className="p-8 text-center text-[#9ca6ba]">Loading assets...</div>
                ) : holdings.length === 0 ? (
                    <div className="p-8 text-center">
                        <p className="text-[#9ca6ba] mb-4">You don't have any stocks yet.</p>
                        <a href="/trading" className="inline-block px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">Start Trading</a>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-[#111318]/50 text-[#9ca6ba] text-xs uppercase font-semibold tracking-wider">
                                <tr>
                                    <th className="px-6 py-4">Symbol</th>
                                    <th className="px-6 py-4">Qty</th>
                                    <th className="px-6 py-4">Avg. Buy</th>
                                    <th className="px-6 py-4">Current Price</th>
                                    <th className="px-6 py-4">Total Value</th>
                                    <th className="px-6 py-4 text-right">P/L</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 text-sm">
                                {holdings.map((stock) => (
                                    <tr key={stock.symbol} className="hover:bg-white/5 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center font-bold text-xs text-white">
                                                    {stock.symbol[0]}
                                                </div>
                                                <div>
                                                    <span className="font-bold text-white block">{stock.symbol}</span>
                                                    <span className="text-[#9ca6ba] text-xs">{stock.name}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-white font-mono">{stock.quantity}</td>
                                        <td className="px-6 py-4 text-[#9ca6ba] font-mono">₹{stock.buyPrice.toFixed(2)}</td>
                                        <td className="px-6 py-4 text-white font-mono">
                                            {stock.currentPrice ? `₹${stock.currentPrice.toFixed(2)}` : 'Loading...'}
                                        </td>
                                        <td className="px-6 py-4 text-white font-bold font-mono">
                                             {stock.currentValue ? `₹${stock.currentValue.toFixed(2)}` : 'Loading...'}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            {stock.unrealizedPL !== undefined ? (
                                                <div className={`font-mono font-medium ${stock.unrealizedPL >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                                    {stock.unrealizedPL >= 0 ? '+' : ''}{stock.unrealizedPL.toFixed(2)}
                                                    <span className="block text-xs opacity-70">
                                                        ({stock.unrealizedPLPercentage.toFixed(2)}%)
                                                    </span>
                                                </div>
                                            ) : (
                                                <span className="text-[#9ca6ba]">-</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default PortfolioPage;
