import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const MapUpdater = ({ center, positions }) => {
  const map = useMap();
  const hasUpdated = useRef(false);

  useEffect(() => {
    if (center && !hasUpdated.current) {
      map.setView([center.latitude, center.longitude], 16);
      hasUpdated.current = true;
    }
  }, [center, map]);

  useEffect(() => {
    if (positions.length > 0) {
      const bounds = positions.map(pos => [pos.latitude, pos.longitude]);
      if (bounds.length > 1) {
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [positions, map]);

  return null;
};

const Map = ({ currentPosition, path }) => {
  const center = currentPosition || { latitude: 51.505, longitude: -0.09 };
  const pathCoordinates = path.map(pos => [pos.latitude, pos.longitude]);

  return (
    <div style={{ height: '400px', width: '100%', borderRadius: '8px', overflow: 'hidden' }}>
      <MapContainer
        center={[center.latitude, center.longitude]}
        zoom={16}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapUpdater center={currentPosition} positions={path} />
        {pathCoordinates.length > 0 && (
          <Polyline
            positions={pathCoordinates}
            color="blue"
            weight={4}
            opacity={0.7}
          />
        )}
        {currentPosition && (
          <Marker position={[currentPosition.latitude, currentPosition.longitude]} />
        )}
      </MapContainer>
    </div>
  );
};

export default Map;
