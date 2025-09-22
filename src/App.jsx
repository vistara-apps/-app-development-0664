import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import NavigationBar from './components/NavigationBar';
import Dashboard from './components/Dashboard';
import PlayerMatchmaking from './components/PlayerMatchmaking';
import CommunityBoard from './components/CommunityBoard';
import YouthTraining from './components/YouthTraining';
import SponsorDiscovery from './components/SponsorDiscovery';

function AppContent() {
  const { state } = useApp();

  const renderCurrentView = () => {
    switch (state.currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'matchmaking':
        return <PlayerMatchmaking />;
      case 'community':
        return <CommunityBoard />;
      case 'training':
        return <YouthTraining />;
      case 'sponsors':
        return <SponsorDiscovery />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <NavigationBar />
        <main>
          {renderCurrentView()}
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;