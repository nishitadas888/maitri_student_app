# Vercel Frontend Deployment Guide

## Prerequisites
- GitHub account with your repo pushed
- Vercel account (https://vercel.com)
- Your backend already deployed on Render (get the URL)

## Steps to Deploy Frontend on Vercel

### 1. Prepare Your Repository
- Ensure your code is pushed to GitHub
- Your `package.json` has build script: `vite build` (already done ✓)
- Vite configuration is correct (already configured ✓)

### 2. Create New Project on Vercel
1. Go to https://vercel.com/dashboard
2. Click **Add New**
3. Select **Project**
4. **Import Git Repository** - select your GitHub repo
5. Choose the repository with your code

### 3. Configure Project Settings
- **Framework Preset**: Vite
- **Root Directory**: `client` (important!)
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

### 4. Add Environment Variables
Before deploying, add environment variables:

Create a `.env.production` file in the client folder OR set via Vercel dashboard:

**Vercel Dashboard Method:**
1. Go to your project Settings
2. Environment Variables
3. Add:
```
VITE_API_URL=https://your-render-backend-url.onrender.com
```

**Alternative - Update in code:**
Update your API calls in React components to use:
```javascript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
```

### 5. Deploy
Click **Deploy** and Vercel will automatically build and deploy your frontend.

### 6. Get Your Frontend URL
After deployment, you'll get a URL like:
```
https://maitri-student.vercel.app
```

This URL needs to be set in your Render backend's `CLIENT_URL` environment variable.

## Important: CORS Configuration
Your backend already has CORS enabled, but ensure your frontend URL is allowed:

Update `server/index.js`:
```javascript
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
```

## Troubleshooting
- **Build fails**: Check that `npm run build` works locally in the client folder
- **API calls fail**: Ensure VITE_API_URL environment variable is set correctly
- **CORS errors**: Verify frontend URL matches CLIENT_URL in backend
- **Blank page**: Check browser console for errors

## Post-Deployment Checklist
- [ ] Backend deployed on Render and running
- [ ] Frontend deployed on Vercel and loading
- [ ] API calls from frontend successfully reach backend
- [ ] Environment variables set correctly on both platforms
- [ ] Tested signup and wellness routes from live frontend
