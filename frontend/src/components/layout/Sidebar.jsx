import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../../store/slices/authSlice';

const Sidebar = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await dispatch(logout());
        navigate('/auth');
    };

    const navItems = [
        { path: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
        { path: '/portfolio', icon: 'pie_chart', label: 'Portfolio' },
        { path: '/trading', icon: 'candlestick_chart', label: 'Trading' },
        { path: '/achievements', icon: 'emoji_events', label: 'Achievements' },
        { path: '/store', icon: 'storefront', label: 'Store' },
    ];

    return (
        <aside className="hidden lg:flex flex-col w-64 bg-[#1b1f27]/60 backdrop-blur-xl border-r border-white/5 h-screen fixed left-0 top-0 z-20">
            {/* Logo */}
            <div className="p-6 flex items-center gap-3">
                <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center shadow-lg text-white font-bold">
                    C
                </div>
                <span className="text-lg font-bold tracking-tight text-white">CryptoGame</span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 space-y-2 py-4">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                                isActive
                                    ? 'bg-primary/10 text-primary shadow-[0_0_15px_rgba(37,106,244,0.15)] border border-primary/20'
                                    : 'text-[#9ca6ba] hover:bg-white/5 hover:text-white'
                            }`
                        }
                    >
                        <span className="material-symbols-outlined">{item.icon}</span>
                        <span className="font-medium text-sm">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Footer / Logout */}
            <div className="p-4 border-t border-white/5">
                <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-[#9ca6ba] hover:bg-red-500/10 hover:text-red-500 transition-all duration-300"
                >
                    <span className="material-symbols-outlined">logout</span>
                    <span className="font-medium text-sm">Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
