import React, { useState } from 'react';
import WalkTracker from './components/WalkTracker';
import WalkHistory from './components/WalkHistory';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('tracker');
  const [refreshHistory, setRefreshHistory] = useState(0);

  const handleWalkSaved = () => {
    setRefreshHistory(prev => prev + 1);
    setActiveTab('history');
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🚶 Walk Tracker</h1>
        <p className="app-subtitle">Track your walks with real-time GPS</p>
      </header>

      <nav className="nav-tabs">
        <button
          className={`nav-tab ${activeTab === 'tracker' ? 'active' : ''}`}
          onClick={() => setActiveTab('tracker')}
        >
          Track Walk
        </button>
        <button
          className={`nav-tab ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          History
        </button>
      </nav>

      <main className="app-content">
        {activeTab === 'tracker' ? (
          <WalkTracker onWalkSaved={handleWalkSaved} />
        ) : (
          <WalkHistory refreshTrigger={refreshHistory} />
        )}
      </main>

      <footer className="app-footer">
        <p>© 2024 Walk Tracker by devrimes | Built with React & Leaflet</p>
      </footer>
    </div>
  );
}

export default App;
