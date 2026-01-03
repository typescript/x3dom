# Deployment Guide

This guide explains how to deploy the Walk Tracker application to various hosting platforms.

## Important Note About HTTPS

The Geolocation API requires a secure context (HTTPS) to function in production. Make sure your hosting platform provides HTTPS support. Most modern hosting platforms (Netlify, Vercel, GitHub Pages, etc.) provide HTTPS by default.

## Option 1: Netlify (Recommended)

Netlify is one of the easiest platforms for deploying React apps.

### Steps:

1. **Build the app:**
   ```bash
   npm run build
   ```

2. **Deploy via Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```
   
   Or simply drag and drop the `build` folder to [Netlify Drop](https://app.netlify.com/drop)

3. **Configure redirects (optional):**
   Create `public/_redirects` file with:
   ```
   /*    /index.html   200
   ```

## Option 2: Vercel

Vercel is another excellent option for React apps.

### Steps:

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. Follow the prompts to complete deployment

## Option 3: GitHub Pages

### Steps:

1. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json:**
   ```json
   {
     "homepage": "https://devrimes.github.io/walk-tracker",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d build"
     }
   }
   ```

3. **Deploy:**
   ```bash
   npm run deploy
   ```

## Option 4: Firebase Hosting

### Steps:

1. **Install Firebase tools:**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login and initialize:**
   ```bash
   firebase login
   firebase init hosting
   ```

3. **Build and deploy:**
   ```bash
   npm run build
   firebase deploy
   ```

## Option 5: AWS S3 + CloudFront

### Steps:

1. **Create S3 bucket** with static website hosting enabled
2. **Build the app:**
   ```bash
   npm run build
   ```
3. **Upload build folder** to S3
4. **Create CloudFront distribution** pointing to S3 bucket
5. **Configure SSL certificate** with AWS Certificate Manager

## Option 6: Docker Container

### Dockerfile:

```dockerfile
# Build stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Build and run:

```bash
docker build -t walk-tracker .
docker run -p 80:80 walk-tracker
```

## Testing the Deployment

After deployment, test the following:

1. **HTTPS is enabled** - Check the URL starts with `https://`
2. **Geolocation works** - Click "Start Walk" and grant permissions
3. **Map loads** - Verify the map tiles load correctly
4. **LocalStorage works** - Complete a walk and check it's saved in history
5. **Responsive design** - Test on mobile devices

## Environment Variables

The app doesn't require environment variables for basic functionality. However, if you want to use custom map tiles or APIs:

1. Create `.env` file (don't commit this):
   ```
   REACT_APP_MAP_TILE_URL=your_custom_tile_url
   ```

2. Use in code:
   ```javascript
   const tileUrl = process.env.REACT_APP_MAP_TILE_URL || 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
   ```

## Performance Optimization

For production deployments:

1. **Enable gzip compression** on your server
2. **Set cache headers** for static assets
3. **Use CDN** for faster global delivery
4. **Monitor bundle size** with `npm run build`

## Troubleshooting

### Geolocation not working after deployment

- Verify site is served over HTTPS
- Check browser console for permission errors
- Ensure domain is not blocked by browser security policies

### Map tiles not loading

- Check for CORS errors in console
- Verify internet connection
- Consider using alternative tile providers if needed

### Build fails

- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version compatibility
- Review error messages in build output

## Custom Domain

Most platforms support custom domains:

1. **Purchase domain** from registrar (e.g., Namecheap, GoDaddy)
2. **Add DNS records** as specified by your hosting platform
3. **Configure SSL** (usually automatic with modern platforms)
4. **Update homepage** in package.json if needed

## Monitoring

Consider adding monitoring tools:

- Google Analytics for usage tracking
- Sentry for error tracking
- Lighthouse for performance monitoring
- Uptime monitors (e.g., UptimeRobot)

## Cost Considerations

Most deployment options are free for small apps:

- **Netlify**: Free tier includes 100GB bandwidth/month
- **Vercel**: Free tier for personal projects
- **GitHub Pages**: Free for public repositories
- **Firebase**: Free tier (Spark plan)
- **AWS**: Free tier for 12 months (with limits)

## Support

For deployment issues specific to this app, please open an issue on the GitHub repository.
