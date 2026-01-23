import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login, register, clearErrors } from '../store/slices/authSlice';
import AuthLayout from '../components/layout/AuthLayout';

const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard');
        }
        if (error) {
            // Optionally could clear error after some time or show toast
        }
    }, [isAuthenticated, navigate, error]);

    const { username, email, password } = formData;

    const onChange = (e) => {
        setFormData({ ...formData, [e.target.type === 'email' ? 'email' : e.target.type === 'password' ? 'password' : 'username']: e.target.value });
        if (error) dispatch(clearErrors());
    };

    const onSubmit = (e) => {
        e.preventDefault();
        if (isLogin) {
            dispatch(login({ email, password }));
        } else {
            dispatch(register({ username, email, password }));
        }
    };

    const toggleMode = (mode) => {
        setIsLogin(mode === 'login');
        dispatch(clearErrors());
        setFormData({ username: '', email: '', password: '' });
    };

    return (
        <AuthLayout>
            <div className="rounded-2xl bg-[#1b1f27]/60 backdrop-blur-xl border border-white/10 shadow-glass flex flex-col relative overflow-hidden transition-transform duration-500 hover:scale-[1.005]">
                {/* Top Glow Line */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
                
                {/* Header Section */}
                <div className="pt-10 px-8 pb-6 text-center">
                    {/* Logo */}
                    <div className="inline-flex items-center justify-center gap-2.5 mb-8 group cursor-default">
                        <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center shadow-lg text-white overflow-hidden">
                            <div className="absolute inset-0 bg-white/20 group-hover:bg-white/10 transition-colors"></div>
                            <span className="material-symbols-outlined relative z-10" style={{ fontSize: '26px' }}>candlestick_chart</span>
                        </div>
                        <span className="text-xl font-bold tracking-tight text-white group-hover:text-primary transition-colors">CryptoGame</span>
                    </div>
                    
                    {/* PageHeading */}
                    <div className="flex flex-col gap-2">
                        <h1 className="text-white tracking-tight text-[28px] font-bold leading-tight">
                            {isLogin ? 'Welcome Back' : 'Create Account'}
                        </h1>
                        <p className="text-[#9ca6ba] text-sm font-normal leading-normal">
                            {isLogin ? 'Access the future of trading.' : 'Start your trading journey today.'}
                        </p>
                    </div>
                </div>

                {/* SegmentedButtons */}
                <div className="px-8 pb-6">
                    <div className="flex p-1.5 bg-[#111318]/50 rounded-xl border border-white/5">
                        <label onClick={() => toggleMode('login')} className="flex-1 cursor-pointer relative group">
                            <input 
                                type="radio" 
                                name="auth_mode" 
                                value="login" 
                                className="peer sr-only" 
                                checked={isLogin} 
                                readOnly 
                            />
                            <div className={`flex items-center justify-center py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${isLogin ? 'bg-[#282e39] text-white shadow-[0_0_10px_rgba(0,0,0,0.2)] border border-white/5' : 'text-[#9ca6ba] group-hover:text-slate-200'}`}>
                                <span className="material-symbols-outlined mr-2 !text-[18px]">login</span>
                                Login
                            </div>
                        </label>
                        <label onClick={() => toggleMode('signup')} className="flex-1 cursor-pointer relative group">
                            <input 
                                type="radio" 
                                name="auth_mode" 
                                value="signup" 
                                className="peer sr-only" 
                                checked={!isLogin} 
                                readOnly 
                            />
                            <div className={`flex items-center justify-center py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${!isLogin ? 'bg-[#282e39] text-white shadow-[0_0_10px_rgba(0,0,0,0.2)] border border-white/5' : 'text-[#9ca6ba] group-hover:text-slate-200'}`}>
                                <span className="material-symbols-outlined mr-2 !text-[18px]">person_add</span>
                                Sign Up
                            </div>
                        </label>
                    </div>
                </div>

                {/* Form Fields */}
                <form onSubmit={onSubmit} className="px-8 pb-2 space-y-5">
                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-500 text-sm text-center">
                            {error}
                        </div>
                    )}

                    {/* TextField: Username (Signup only) */}
                    {!isLogin && (
                        <div className="space-y-2">
                            <label className="block text-white text-sm font-medium leading-normal ml-1">Username</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9ca6ba] group-focus-within:text-primary transition-colors duration-300">
                                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>badge</span>
                                </div>
                                <input 
                                    type="text" 
                                    className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-1 focus:ring-primary border border-[#3b4354] bg-[#111318]/50 hover:bg-[#111318]/80 focus:bg-[#111318] focus:border-primary h-12 placeholder:text-[#9ca6ba]/50 pl-11 pr-4 text-sm font-normal leading-normal transition-all duration-300" 
                                    placeholder="Enter your username"
                                    value={username}
                                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                                    required
                                />
                            </div>
                        </div>
                    )}

                    {/* TextField: Email */}
                    <div className="space-y-2">
                        <label className="block text-white text-sm font-medium leading-normal ml-1">Email Address</label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9ca6ba] group-focus-within:text-primary transition-colors duration-300">
                                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>mail</span>
                            </div>
                            <input 
                                type="email" 
                                className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-1 focus:ring-primary border border-[#3b4354] bg-[#111318]/50 hover:bg-[#111318]/80 focus:bg-[#111318] focus:border-primary h-12 placeholder:text-[#9ca6ba]/50 pl-11 pr-4 text-sm font-normal leading-normal transition-all duration-300" 
                                placeholder="trader@cryptogame.com"
                                value={email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                required
                            />
                        </div>
                    </div>

                    {/* TextField: Password */}
                    <div className="space-y-2">
                        <div className="flex items-center justify-between ml-1">
                            <label className="block text-white text-sm font-medium leading-normal">Password</label>
                        </div>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9ca6ba] group-focus-within:text-primary transition-colors duration-300">
                                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>lock</span>
                            </div>
                            <input 
                                type="password" 
                                className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-1 focus:ring-primary border border-[#3b4354] bg-[#111318]/50 hover:bg-[#111318]/80 focus:bg-[#111318] focus:border-primary h-12 placeholder:text-[#9ca6ba]/50 pl-11 pr-11 text-sm font-normal leading-normal transition-all duration-300" 
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setFormData({...formData, password: e.target.value})}
                                required
                            />
                            <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#9ca6ba] hover:text-white transition-colors cursor-pointer outline-none">
                                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>visibility</span>
                            </button>
                        </div>
                    </div>

                    {/* MetaText: Forgot Password */}
                    {isLogin && (
                        <div className="flex justify-end pt-1">
                            <a href="#" className="text-[#9ca6ba] text-xs font-normal hover:text-primary transition-colors hover:underline decoration-primary/30 underline-offset-4">Forgot Password?</a>
                        </div>
                    )}

                    {/* Primary Button */}
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full relative group overflow-hidden bg-primary hover:bg-blue-600 text-white font-semibold py-3.5 rounded-xl shadow-neon transition-all duration-300 transform active:scale-[0.98] mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        <span className="relative flex items-center justify-center gap-2">
                            {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
                            {!loading && <span className="material-symbols-outlined text-[18px]">arrow_forward</span>}
                        </span>
                    </button>
                </form>

                {/* Social Divider */}
                <div className="px-8 py-6">
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-[#3b4354]/50"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase tracking-wider">
                            <span className="px-3 bg-[#1e232d] text-[#9ca6ba] rounded-full">Or continue with</span>
                        </div>
                    </div>
                    {/* Social Buttons Grid */}
                    <div className="grid grid-cols-2 gap-3 mt-6">
                        <button type="button" className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#282e39]/50 hover:bg-[#282e39] border border-[#3b4354] hover:border-[#9ca6ba] rounded-lg transition-all group">
                            {/* SVG for Google */}
                            <svg className="w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 24 24"><path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"></path></svg>
                            <span className="text-sm font-medium text-[#9ca6ba] group-hover:text-white">Google</span>
                        </button>
                        <button type="button" className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#282e39]/50 hover:bg-[#282e39] border border-[#3b4354] hover:border-[#9ca6ba] rounded-lg transition-all group">
                            {/* SVG for GitHub */}
                            <svg className="w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33c.85 0 1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"></path></svg>
                            <span className="text-sm font-medium text-[#9ca6ba] group-hover:text-white">GitHub</span>
                        </button>
                    </div>
                </div>
            </div>
        </AuthLayout>
    );
};

export default AuthPage;
