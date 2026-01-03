import React, { useState, useEffect } from 'react';
import { getWalkHistory, deleteWalk, clearHistory } from '../utils/storage';
import { formatDistance, formatTime } from '../utils/distance';
import Map from './Map';
import './WalkHistory.css';

const WalkHistory = ({ refreshTrigger }) => {
  const [history, setHistory] = useState([]);
  const [selectedWalk, setSelectedWalk] = useState(null);

  useEffect(() => {
    loadHistory();
  }, [refreshTrigger]);

  const loadHistory = () => {
    const walks = getWalkHistory();
    setHistory(walks);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this walk?')) {
      deleteWalk(id);
      loadHistory();
      if (selectedWalk && selectedWalk.id === id) {
        setSelectedWalk(null);
      }
    }
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to delete all walks? This cannot be undone.')) {
      clearHistory();
      loadHistory();
      setSelectedWalk(null);
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  return (
    <div className="walk-history">
      <div className="history-header">
        <h2>Walk History</h2>
        {history.length > 0 && (
          <button className="btn btn-clear-all" onClick={handleClearAll}>
            Clear All
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="empty-state">
          <p>No walks recorded yet. Start tracking your first walk!</p>
        </div>
      ) : (
        <>
          <div className="history-summary">
            <div className="summary-card">
              <div className="summary-label">Total Walks</div>
              <div className="summary-value">{history.length}</div>
            </div>
            <div className="summary-card">
              <div className="summary-label">Total Distance</div>
              <div className="summary-value">
                {formatDistance(history.reduce((sum, walk) => sum + walk.distance, 0))}
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-label">Total Time</div>
              <div className="summary-value">
                {formatTime(history.reduce((sum, walk) => sum + walk.duration, 0))}
              </div>
            </div>
          </div>

          <div className="history-list">
            {history.map((walk) => (
              <div
                key={walk.id}
                className={`history-item ${selectedWalk?.id === walk.id ? 'selected' : ''}`}
                onClick={() => setSelectedWalk(selectedWalk?.id === walk.id ? null : walk)}
              >
                <div className="history-item-header">
                  <div className="history-item-date">{formatDate(walk.timestamp)}</div>
                  <button
                    className="btn-delete"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(walk.id);
                    }}
                  >
                    Delete
                  </button>
                </div>
                <div className="history-item-stats">
                  <span className="history-stat">
                    <strong>Distance:</strong> {formatDistance(walk.distance)}
                  </span>
                  <span className="history-stat">
                    <strong>Time:</strong> {formatTime(walk.duration)}
                  </span>
                  <span className="history-stat">
                    <strong>Avg Speed:</strong>{' '}
                    {walk.duration > 0
                      ? `${((walk.distance / 1000) / (walk.duration / 3600)).toFixed(2)} km/h`
                      : '0.00 km/h'}
                  </span>
                </div>
                {selectedWalk?.id === walk.id && walk.path.length > 0 && (
                  <div className="history-item-map">
                    <Map currentPosition={null} path={walk.path} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default WalkHistory;
