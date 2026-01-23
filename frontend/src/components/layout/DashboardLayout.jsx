import React from 'react';
import Sidebar from './Sidebar';

const DashboardLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-background-dark text-white font-display selection:bg-primary selection:text-white">
            <Sidebar />
            <main className="lg:ml-64 min-h-screen relative p-4 lg:p-8">
                {/* Background ambient effects */}
                <div className="fixed top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen opacity-30"></div>
                <div className="fixed bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen opacity-30"></div>
                
                <div className="relative z-10 max-w-7xl mx-auto space-y-8">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
