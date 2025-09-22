import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useApp } from '../context/AppContext';
import { Home, Users, Calendar, BookOpen, DollarSign } from 'lucide-react';

export default function NavigationBar() {
  const { state, dispatch } = useApp();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'matchmaking', label: 'Find Players', icon: Users },
    { id: 'community', label: 'Community', icon: Calendar },
    { id: 'training', label: 'Training', icon: BookOpen },
    { id: 'sponsors', label: 'Sponsors', icon: DollarSign },
  ];

  return (
    <nav className="card p-4 mb-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-background font-bold text-sm">NH</span>
          </div>
          <h1 className="text-xl font-bold">Nohejbal Hub Connect</h1>
        </div>
        
        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => dispatch({ type: 'SET_VIEW', payload: id })}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                state.currentView === id
                  ? 'bg-primary text-white'
                  : 'bg-surface hover:bg-border text-text-secondary hover:text-text'
              }`}
            >
              <Icon size={16} />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>
        
        <div className="w-full sm:w-auto">
          <ConnectButton />
        </div>
      </div>
    </nav>
  );
}