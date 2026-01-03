import React, { useState, useEffect, useCallback } from 'react';
import useGeolocation from '../hooks/useGeolocation';
import Map from './Map';
import { calculateDistance, formatDistance, formatTime } from '../utils/distance';
import { saveWalk } from '../utils/storage';
import './WalkTracker.css';

const WalkTracker = ({ onWalkSaved }) => {
  const { position, error, isTracking, startTracking, stopTracking } = useGeolocation();
  const [path, setPath] = useState([]);
  const [distance, setDistance] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isWalking, setIsWalking] = useState(false);
  const [startTime, setStartTime] = useState(null);

  useEffect(() => {
    let interval;
    if (isWalking && startTime) {
      interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isWalking, startTime]);

  useEffect(() => {
    if (isTracking && position && isWalking) {
      setPath(prevPath => {
        const newPath = [...prevPath];
        
        if (newPath.length > 0) {
          const lastPos = newPath[newPath.length - 1];
          const dist = calculateDistance(
            lastPos.latitude,
            lastPos.longitude,
            position.latitude,
            position.longitude
          );
          
          if (dist > 5) {
            newPath.push(position);
            setDistance(prevDistance => prevDistance + dist);
          }
        } else {
          newPath.push(position);
        }
        
        return newPath;
      });
    }
  }, [position, isTracking, isWalking]);

  const handleStart = useCallback(() => {
    setIsWalking(true);
    setStartTime(Date.now());
    setPath([]);
    setDistance(0);
    setElapsedTime(0);
    startTracking();
  }, [startTracking]);

  const handleStop = useCallback(() => {
    setIsWalking(false);
    stopTracking();
    
    if (path.length > 0) {
      const walk = {
        path,
        distance,
        duration: elapsedTime
      };
      saveWalk(walk);
      if (onWalkSaved) {
        onWalkSaved();
      }
    }
  }, [path, distance, elapsedTime, stopTracking, onWalkSaved]);

  const handleReset = useCallback(() => {
    setPath([]);
    setDistance(0);
    setElapsedTime(0);
    setStartTime(null);
  }, []);

  return (
    <div className="walk-tracker">
      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-label">Distance</div>
          <div className="stat-value">{formatDistance(distance)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Time</div>
          <div className="stat-value">{formatTime(elapsedTime)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Speed</div>
          <div className="stat-value">
            {elapsedTime > 0
              ? `${((distance / 1000) / (elapsedTime / 3600)).toFixed(2)} km/h`
              : '0.00 km/h'}
          </div>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="map-container">
        <Map currentPosition={position} path={path} />
      </div>

      <div className="controls">
        {!isWalking ? (
          <>
            <button className="btn btn-start" onClick={handleStart}>
              Start Walk
            </button>
            {path.length > 0 && (
              <button className="btn btn-reset" onClick={handleReset}>
                Reset
              </button>
            )}
          </>
        ) : (
          <button className="btn btn-stop" onClick={handleStop}>
            Stop Walk
          </button>
        )}
      </div>

      {position && (
        <div className="location-info">
          <small>
            Latitude: {position.latitude.toFixed(6)}, 
            Longitude: {position.longitude.toFixed(6)}
            {position.accuracy && ` (±${position.accuracy.toFixed(0)}m)`}
          </small>
        </div>
      )}
    </div>
  );
};

export default WalkTracker;
