import React from 'react';
import { motion } from 'framer-motion';

const AuthLayout = ({ children }) => {
    return (
        <div className="bg-background-dark font-display antialiased text-white overflow-x-hidden selection:bg-primary selection:text-white min-h-screen flex flex-col relative group/design-root">
            {/* Background Layer with Gradient Mesh & Noise */}
            <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
                {/* Abstract gradient orbs */}
                <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen opacity-40 animate-pulse-slow"></div>
                <div className="absolute bottom-[-10%] right-[-5%] w-[700px] h-[700px] bg-purple-600/10 rounded-full blur-[140px] mix-blend-screen opacity-40 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
                <div className="absolute top-[30%] left-[60%] w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[90px] mix-blend-screen opacity-30 animate-float"></div>
                
                {/* Subtle Grid Pattern */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03]"></div>
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
            </div>

            {/* Main Content Container */}
            <div className="relative z-10 flex-grow flex items-center justify-center p-4 sm:p-6 lg:p-8">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-[440px]"
                >
                    {children}
                </motion.div>
                
                {/* Bottom Links */}
                <div className="absolute bottom-6 flex gap-6 text-xs text-[#9ca6ba]/60">
                    <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    <span className="text-[#9ca6ba]/20">•</span>
                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                    <span className="text-[#9ca6ba]/20">•</span>
                    <a href="#" className="hover:text-white transition-colors">Help Center</a>
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
