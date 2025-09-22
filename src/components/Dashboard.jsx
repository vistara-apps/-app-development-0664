import React from 'react';
import { useApp } from '../context/AppContext';
import { Users, Calendar, Trophy, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const { state } = useApp();

  const stats = [
    { label: 'Active Players', value: '1,234', icon: Users, color: 'text-accent' },
    { label: 'Games This Week', value: '89', icon: Calendar, color: 'text-primary' },
    { label: 'Training Sessions', value: '156', icon: Trophy, color: 'text-orange-400' },
    { label: 'Community Growth', value: '+23%', icon: TrendingUp, color: 'text-green-400' },
  ];

  const recentActivity = [
    'New player joined: @TomPrague',
    'Court booked at Prague Sport Center',
    'Training module completed: Basic Serving',
    'Community post liked by 5 users',
  ];

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h2 className="text-2xl font-semibold mb-6">Welcome to Nohejbal Hub Connect</h2>
        <p className="text-text-secondary mb-6">
          Your all-in-one digital ecosystem for nohejbal enthusiasts. Connect with players, 
          book courts, and grow your skills in the nohejbal community.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-background p-4 rounded-lg border border-border">
              <div className="flex items-center justify-between mb-2">
                <Icon size={20} className={color} />
                <span className="text-2xl font-bold">{value}</span>
              </div>
              <p className="text-sm text-text-secondary">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-background rounded-lg">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-sm text-text-secondary">{activity}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="btn-primary w-full justify-center">
              Find Players Near You
            </button>
            <button className="btn-accent w-full justify-center">
              Book a Court
            </button>
            <button className="bg-surface hover:bg-border text-text font-medium px-4 py-2 rounded-lg transition-colors duration-200 w-full">
              Browse Training Modules
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}