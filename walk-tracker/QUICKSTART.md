# Quick Start Guide

Get up and running with Walk Tracker in 5 minutes!

## Prerequisites

- Node.js 14+ installed ([Download here](https://nodejs.org/))
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- Location services enabled on your device

## Installation

1. **Navigate to the project:**
   ```bash
   cd walk-tracker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   
   This will install React, Leaflet, and other required packages.

3. **Start the development server:**
   ```bash
   npm start
   ```
   
   The app will automatically open in your browser at `http://localhost:3000`

## First Walk

### Step 1: Grant Location Permission
When you first open the app and click "Start Walk", your browser will ask for permission to access your location. Click "Allow" or "Accept".

### Step 2: Start Tracking
1. Click on the **"Track Walk"** tab (should be active by default)
2. Click the green **"Start Walk"** button
3. You should see your current location appear on the map as a marker

### Step 3: Take a Walk
- Walk around with your device
- Watch the blue line appear on the map showing your path
- See real-time updates of:
  - Distance traveled
  - Elapsed time
  - Current speed

### Step 4: Stop and Save
- Click the red **"Stop Walk"** button when finished
- Your walk is automatically saved to browser storage
- You'll be redirected to the History tab

### Step 5: View Your Walk
- Click on your saved walk in the History tab
- The walk expands to show the route on the map
- View detailed statistics about your walk

## Testing Without Walking

If you want to test the app without actually walking:

1. **Use Chrome DevTools to simulate movement:**
   - Open Chrome DevTools (F12)
   - Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
   - Type "sensors" and select "Show Sensors"
   - Under "Location", select a city or enter custom coordinates
   - Change coordinates while tracking to simulate movement

2. **Use Firefox Developer Tools:**
   - Open Developer Tools (F12)
   - Go to the "Settings" gear icon
   - Enable "Prompt when a website asks to access location data"
   - You can set a custom location

## Project Structure

```
walk-tracker/
├── public/              # Static files
├── src/
│   ├── components/      # React components
│   │   ├── Map.js      # Map display component
│   │   ├── WalkTracker.js    # Main tracking component
│   │   └── WalkHistory.js    # History display component
│   ├── hooks/          # Custom React hooks
│   │   └── useGeolocation.js # GPS tracking hook
│   ├── utils/          # Utility functions
│   │   ├── distance.js # Distance calculations
│   │   └── storage.js  # LocalStorage management
│   ├── App.js          # Main app component
│   └── index.js        # Entry point
├── package.json        # Dependencies
└── README.md          # Documentation
```

## Key Features to Try

### Real-time Tracking
- Start a walk and watch the stats update every second
- See the route draw on the map as you move

### History Management
- View all past walks in the History tab
- Click any walk to see its route on the map
- Delete individual walks or clear all history

### Statistics
- Distance in meters/kilometers
- Time in minutes:seconds
- Average speed in km/h
- Total summary across all walks

## Troubleshooting

### Location Not Working
**Problem:** "Geolocation is not supported by your browser"
- **Solution:** Use a modern browser (Chrome 50+, Firefox 55+, Safari 14+)

**Problem:** Location permission denied
- **Solution:** 
  - Check browser address bar for permission icon
  - Go to browser settings and allow location access
  - Try reloading the page

### Map Not Loading
**Problem:** Map shows blank/gray tiles
- **Solution:**
  - Check your internet connection
  - Wait a few seconds for tiles to load
  - Try refreshing the page

### Nothing Happens When Starting Walk
**Problem:** Click "Start Walk" but nothing happens
- **Solution:**
  - Check browser console (F12) for errors
  - Grant location permissions
  - Ensure you're using HTTPS in production

## Building for Production

When ready to deploy:

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment instructions.

## Next Steps

- Read the full [README.md](./README.md) for detailed documentation
- Check [DEPLOYMENT.md](./DEPLOYMENT.md) for hosting options
- Customize styles in `src/components/*.css`
- Add new features or modify existing ones

## Development Tips

### Hot Reload
The development server supports hot reloading. Make changes to any file and see them instantly in the browser.

### Browser Console
Keep the browser console open (F12) to see:
- GPS position updates
- Any errors or warnings
- Storage operations

### Testing on Mobile
To test on your phone while developing:
1. Find your computer's local IP (e.g., 192.168.1.100)
2. Make sure your phone is on the same WiFi network
3. Access `http://YOUR_IP:3000` from your phone's browser

### LocalStorage Inspection
To view saved walks in browser:
1. Open DevTools (F12)
2. Go to "Application" tab (Chrome) or "Storage" tab (Firefox)
3. Expand "Local Storage"
4. Look for `walk_tracker_history`

## Common Customizations

### Change Map Style
Edit `src/components/Map.js` and change the TileLayer URL:
```javascript
url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
```

Other free options:
- `https://tiles.wmflabs.org/bw-mapnik/{z}/{x}/{y}.png` (Black & white)
- `https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}` (Topographic)

### Change Color Scheme
Edit the CSS files in `src/components/` to customize colors:
- `WalkTracker.css` - Tracking screen colors
- `WalkHistory.css` - History screen colors
- `App.css` - Global app colors

### Adjust Tracking Sensitivity
Edit `src/components/WalkTracker.js` line 47:
```javascript
if (dist > 5) {  // Change 5 to adjust meters threshold
```

## Support

Having issues? 
1. Check the browser console for errors
2. Read the [README.md](./README.md)
3. Review [DEPLOYMENT.md](./DEPLOYMENT.md) if deploying
4. Open an issue on GitHub

## Enjoy!

Happy walking! 🚶‍♂️🗺️
