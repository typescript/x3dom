# Walk Tracker 🚶

A React-based web application for tracking walks using real-time GPS geolocation. Track your distance, time, speed, and view your route on an interactive map. All data is stored locally in your browser.

## Features

### Core Functionality
- **Real-time GPS Tracking**: Uses the browser's Geolocation API to track your position as you walk
- **Interactive Map**: Displays your current location and walking route on an OpenStreetMap-powered interactive map
- **Live Statistics**: View real-time updates of:
  - Distance traveled (meters/kilometers)
  - Elapsed time (minutes:seconds)
  - Average speed (km/h)
- **Start/Stop Controls**: Simple controls to start and stop tracking your walk
- **Walk History**: View all your past walks with detailed statistics
- **Local Storage**: All walk data is saved in your browser's local storage - no backend required

### Additional Features
- **Route Visualization**: See your walking path drawn on the map with a blue line
- **Position Accuracy**: View GPS accuracy information
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Summary Statistics**: View total distance, time, and walk count across all saved walks
- **Walk Management**: Delete individual walks or clear entire history

## Technology Stack

- **React** - UI framework
- **Leaflet** - Interactive maps
- **React-Leaflet** - React components for Leaflet
- **OpenStreetMap** - Free map tiles (no API key required)
- **Geolocation API** - Browser-native GPS tracking
- **LocalStorage API** - Client-side data persistence

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- A modern web browser with Geolocation support
- HTTPS connection (required for Geolocation API in production)

### Installation

1. Navigate to the project directory:
```bash
cd walk-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Usage

### Starting a Walk
1. Click the "Track Walk" tab
2. Click the "Start Walk" button
3. Allow location access when prompted by your browser
4. Start walking! Your position will update automatically
5. Watch your stats update in real-time

### Stopping a Walk
1. Click the "Stop Walk" button
2. Your walk will be automatically saved to history
3. You'll be redirected to the History tab to view your completed walk

### Viewing History
1. Click the "History" tab
2. See summary statistics for all walks
3. Click on any walk to expand and view its route on the map
4. Delete individual walks or clear all history

## How It Works

### Distance Calculation
The app uses the Haversine formula to calculate the distance between GPS coordinates:
- Tracks your position every few seconds
- Calculates distance between consecutive points
- Filters out small movements (< 5 meters) to reduce GPS noise
- Accumulates total distance throughout the walk

### Data Storage
Walk data is stored in browser LocalStorage with the following structure:
```javascript
{
  id: timestamp,
  timestamp: ISO string,
  distance: meters,
  duration: seconds,
  path: [
    { latitude, longitude, accuracy, timestamp },
    ...
  ]
}
```

### GPS Tracking
- Uses `navigator.geolocation.watchPosition()` for continuous tracking
- High accuracy mode enabled for best results
- Position updates typically every 1-3 seconds depending on device
- Displays accuracy radius in meters

## Browser Compatibility

The app requires:
- Geolocation API support
- LocalStorage support
- Modern JavaScript (ES6+)

Supported browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Privacy & Security

- **No Server Required**: All data stays on your device
- **No Tracking**: No analytics or third-party tracking
- **HTTPS Required**: Geolocation API requires secure context
- **User Control**: Delete your data anytime

## Limitations

- Requires active internet connection for map tiles
- GPS accuracy depends on device and environment
- Battery usage increases during active tracking
- LocalStorage has size limits (typically 5-10MB)
- Indoor GPS accuracy may be reduced

## Troubleshooting

### Location not working
- Ensure you've granted location permissions
- Check that you're using HTTPS (required in production)
- Try refreshing the page
- Check browser console for errors

### Map not loading
- Verify internet connection
- Check browser console for network errors
- Clear browser cache and reload

### Data not saving
- Check browser's LocalStorage isn't disabled
- Verify you haven't exceeded storage quota
- Try different browser

## Future Enhancements

Potential features for future versions:
- Export walks as GPX files
- Import existing GPX tracks
- Elevation tracking
- Pace calculations
- Walking goals and challenges
- Dark mode
- Offline map support
- Share walks with friends

## Contributing

This is an MVP (Minimum Viable Product). Contributions and suggestions are welcome!

## License

This project is open source and available under the MIT License.

## Author

**devrimes**

## Acknowledgments

- OpenStreetMap contributors for map data
- Leaflet.js for the excellent mapping library
- React team for the amazing framework
