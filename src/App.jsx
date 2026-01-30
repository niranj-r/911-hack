import React from 'react';
import './App.css';
import HeaderBar from './components/HeaderBar';
import DigitalTwin from './components/DigitalTwin';
import MetricsPanel from './components/MetricsPanel';
import ActionFeed from './components/ActionFeed';
import ChartsPanel from './components/ChartsPanel';
import Leaderboard from './components/Leaderboard';

function App() {
  return (
    <div className="control-room">
      {/* Header Bar - Full Width */}
      <HeaderBar />

      {/* Main Content - Bento Grid */}
      <div className="main-content">
        {/* Left Panel - Digital Twin */}
        <DigitalTwin />

        {/* Right Top - Metrics */}
        <MetricsPanel />

        {/* Right Bottom - Action Feed */}
        <ActionFeed />
      </div>

      {/* Bottom Content */}
      <div className="bottom-content">
        {/* Bottom Left - Charts */}
        <ChartsPanel />

        {/* Bottom Right - Leaderboard */}
        <Leaderboard />
      </div>
    </div>
  );
}

export default App;
