import React from 'react';
import { View } from '../types';
import { HomeIcon, ChatBubbleIcon, UserCircleIcon } from './icons';

interface BottomNavProps {
  currentView: View;
  setView: (view: View) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, setView }) => {
  const navItems = [
    { view: 'HOME' as View, icon: HomeIcon, label: 'Inicio' },
    { view: 'MATCHES' as View, icon: ChatBubbleIcon, label: 'Matches' },
    { view: 'PROFILE' as View, icon: UserCircleIcon, label: 'Perfil' },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 h-24 bg-white/70 backdrop-blur-lg flex justify-around items-center pt-1">
      {navItems.map(({ view, icon: Icon, label }) => {
        const isActive = currentView === view;
        return (
          <button
            key={view}
            onClick={() => setView(view)}
            className={`flex flex-col items-center justify-center gap-1 transition-colors duration-300 w-20 h-20 rounded-2xl ${
              isActive ? 'text-rose-500 font-bold' : 'text-gray-400 font-medium'
            }`}
          >
            <Icon className="w-7 h-7" />
            <span className="text-xs tracking-tight">{label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;