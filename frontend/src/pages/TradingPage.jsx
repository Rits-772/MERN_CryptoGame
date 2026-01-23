import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DashboardLayout from '../components/layout/DashboardLayout';
import { fetchSymbols, fetchQuote, clearStockError } from '../store/slices/stocksSlice';
import { buyStock, sellStock, resetTradeStatus } from '../store/slices/portfolioSlice';

const TradingPage = () => {
    const dispatch = useDispatch();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSymbol, setSelectedSymbol] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [tradeType, setTradeType] = useState('buy');

    const { symbols, currentQuote, loading: stockLoading, error: stockError } = useSelector((state) => state.stocks);
    const { tradeLoading, error: tradeError, tradeSuccess } = useSelector((state) => state.portfolio);
    const { user } = useSelector((state) => state.auth);

    useEffect(() => {
        dispatch(fetchSymbols());
    }, [dispatch]);

    // Format currency
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR'
        }).format(amount);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm) {
            dispatch(fetchQuote(searchTerm));
            setSelectedSymbol(searchTerm.toUpperCase());
            dispatch(resetTradeStatus());
        }
    };

    const handleTrade = (e) => {
        e.preventDefault();
        const tradeData = {
            symbol: selectedSymbol,
            quantity: parseInt(quantity),
            name: selectedSymbol // Ideally fetch this from symbol list
        };

        if (tradeType === 'buy') {
            dispatch(buyStock(tradeData));
        } else {
            dispatch(sellStock(tradeData));
        }
    };

    const totalCost = currentQuote ? currentQuote.currentPrice * quantity : 0;

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-2 mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Trading Floor</h1>
                <p className="text-[#9ca6ba]">Real-time market access. Execute your strategy.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Market Search & Data */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Search Bar */}
                    <form onSubmit={handleSearch} className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#9ca6ba]">
                            <span className="material-symbols-outlined">search</span>
                        </div>
                        <input
                            type="text"
                            className="w-full bg-[#1b1f27] border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-[#9ca6ba]/50"
                            placeholder="Search stock symbol (e.g., AAPL, GOOGL)"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button 
                            type="submit"
                            className="absolute right-2 top-2 bottom-2 bg-primary/20 hover:bg-primary/30 text-primary px-4 rounded-lg text-sm font-semibold transition-colors"
                        >
                            Get Quote
                        </button>
                    </form>

                    {/* Stock Info Card */}
                    {selectedSymbol && currentQuote && (
                        <div className="relative p-8 rounded-2xl bg-[#1b1f27]/80 border border-white/5 backdrop-blur-sm overflow-hidden">
                            <div className="absolute top-0 right-0 p-32 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
                            
                            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <h2 className="text-4xl font-bold text-white">{selectedSymbol}</h2>
                                        <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-[#9ca6ba]">USD</span>
                                    </div>
                                    <p className="text-[#9ca6ba] text-sm">Real-time Data</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-5xl font-bold text-white tracking-tight">
                                        ${currentQuote.currentPrice?.toFixed(2)}
                                    </p>
                                    <div className={`flex items-center justify-end gap-1 mt-2 text-sm font-medium ${currentQuote.currentPrice >= currentQuote.openPrice ? 'text-green-500' : 'text-red-500'}`}>
                                        <span className="material-symbols-outlined text-[18px]">
                                            {currentQuote.currentPrice >= currentQuote.openPrice ? 'trending_up' : 'trending_down'}
                                        </span>
                                        {currentQuote.currentPrice >= currentQuote.openPrice ? '+' : ''}
                                        {((currentQuote.currentPrice - currentQuote.openPrice) / currentQuote.openPrice * 100).toFixed(2)}%
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/5">
                                <div>
                                    <p className="text-[#9ca6ba] text-xs uppercase tracking-wider mb-1">Open</p>
                                    <p className="text-white font-mono">${currentQuote.openPrice}</p>
                                </div>
                                <div>
                                    <p className="text-[#9ca6ba] text-xs uppercase tracking-wider mb-1">High</p>
                                    <p className="text-white font-mono">${currentQuote.highPrice}</p>
                                </div>
                                <div>
                                    <p className="text-[#9ca6ba] text-xs uppercase tracking-wider mb-1">Low</p>
                                    <p className="text-white font-mono">${currentQuote.lowPrice}</p>
                                </div>
                                <div>
                                    <p className="text-[#9ca6ba] text-xs uppercase tracking-wider mb-1">Prev. Close</p>
                                    <p className="text-white font-mono">${currentQuote.previousClose}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Error Message */}
                    {stockError && (
                        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-center">
                            {stockError}
                        </div>
                    )}
                </div>

                {/* Trading Panel */}
                <div className="bg-[#1b1f27]/60 border border-white/5 backdrop-blur-xl p-6 rounded-2xl h-fit">
                    <h3 className="text-xl font-bold text-white mb-6">Place Order</h3>
                    
                    <div className="flex p-1 bg-[#111318] rounded-xl mb-6">
                        <button 
                            onClick={() => setTradeType('buy')}
                            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${tradeType === 'buy' ? 'bg-green-600 text-white shadow-lg' : 'text-[#9ca6ba] hover:text-white'}`}
                        >
                            Buy
                        </button>
                        <button 
                            onClick={() => setTradeType('sell')}
                            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${tradeType === 'sell' ? 'bg-red-600 text-white shadow-lg' : 'text-[#9ca6ba] hover:text-white'}`}
                        >
                            Sell
                        </button>
                    </div>

                    <div className="space-y-4 mb-6">
                        <div className="flex justify-between text-sm">
                            <span className="text-[#9ca6ba]">Available Cash</span>
                            <span className="text-white font-medium">₹{user?.cashBalance?.toLocaleString()}</span>
                        </div>
                        
                        <div>
                            <label className="block text-[#9ca6ba] text-xs font-medium uppercase tracking-wider mb-2">Quantity</label>
                            <div className="relative">
                                <input
                                    type="number"
                                    min="1"
                                    className="w-full bg-[#111318] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors font-mono"
                                    value={quantity}
                                    onChange={(e) => setQuantity(e.target.value)}
                                />
                                <span className="absolute right-4 top-3 text-[#9ca6ba] text-sm">Shares</span>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-white/5">
                            <div className="flex justify-between items-center text-lg">
                                <span className="text-white font-semibold">Total Estimated</span>
                                <span className="text-white font-bold font-mono">${totalCost.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>

                    {(tradeError || tradeSuccess) && (
                        <div className={`p-3 rounded-lg text-sm text-center mb-4 ${tradeError ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'}`}>
                            {tradeError || tradeSuccess}
                        </div>
                    )}

                    <button 
                        onClick={handleTrade}
                        disabled={!selectedSymbol || !currentQuote ||  tradeLoading}
                        className={`w-full py-4 rounded-xl font-bold text-white transition-all transform active:scale-[0.98] ${
                            !selectedSymbol ? 'bg-[#282e39] cursor-not-allowed text-[#9ca6ba]' :
                            tradeType === 'buy' ? 'bg-green-600 hover:bg-green-500 shadow-[0_0_20px_rgba(22,163,74,0.3)]' : 'bg-red-600 hover:bg-red-500 shadow-[0_0_20px_rgba(220,38,38,0.3)]'
                        }`}
                    >
                        {tradeLoading ? 'Processing...' : tradeType === 'buy' ? `Buy ${selectedSymbol || 'Stock'}` : `Sell ${selectedSymbol || 'Stock'}`}
                    </button>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default TradingPage;
