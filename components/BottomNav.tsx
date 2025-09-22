
import React from 'react';
import { NavLink } from 'react-router-dom';
import { GameController, Trophy, Calendar } from './Icons';

const BottomNav: React.FC = () => {
    const commonClasses = "flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200";
    const activeClass = "text-cyan-400";
    const inactiveClass = "text-slate-400 hover:text-cyan-300";

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-slate-800 border-t border-slate-700 shadow-lg max-w-lg mx-auto rounded-t-xl">
            <div className="flex justify-around">
                <NavLink to="/ranking" className={({ isActive }) => `${commonClasses} ${isActive ? activeClass : inactiveClass}`}>
                    <Trophy />
                    <span className="text-xs mt-1">Ranking</span>
                </NavLink>
                <NavLink to="/" className={({ isActive }) => `${commonClasses} ${isActive ? activeClass : inactiveClass}`}>
                    <GameController />
                    <span className="text-xs mt-1">Registrar</span>
                </NavLink>
                <NavLink to="/schedule" className={({ isActive }) => `${commonClasses} ${isActive ? activeClass : inactiveClass}`}>
                    <Calendar />
                    <span className="text-xs mt-1">Agendar</span>
                </NavLink>
            </div>
        </nav>
    );
};

export default BottomNav;