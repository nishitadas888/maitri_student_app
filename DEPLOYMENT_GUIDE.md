# 🚀 Full Deployment Guide - Maitri Student App

## Overview
This guide covers deploying the Maitri Student App:
- **Backend**: Render
- **Frontend**: Vercel
- **Database**: MongoDB Atlas

## Architecture
```
Frontend (Vercel)
       ↓
VITE_API_URL
       ↓
Backend API (Render)
       ↓
MongoDB Atlas
```

## Phase 1: Backend Deployment (Render)

### Step 1.1: Prepare the Backend
- ✅ `package.json` updated with `start` and `dev` scripts
- ✅ CORS configured with environment variables
- Create `.env` locally with:
  ```
  MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
  PORT=5000
  CLIENT_URL=http://localhost:3000
  ```

### Step 1.2: Set up MongoDB Atlas
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Create a database user with username/password
4. Get connection string: `mongodb+srv://user:pass@cluster.mongodb.net/dbname`
5. **Important**: Go to Network Access and add IP `0.0.0.0/0` to allow Render to connect

### Step 1.3: Deploy to Render
See [RENDER_DEPLOYMENT.md](./RENDER_DEPLOYMENT.md) for detailed steps

**Key configurations:**
- Build Command: `npm install`
- Start Command: `npm start`
- Add environment variables (see section below)

### Step 1.4: Environment Variables on Render
Add these in Render dashboard → Environment:
```
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname
PORT=5000
CLIENT_URL=https://your-vercel-domain.vercel.app
```

**After deployment, copy your Render URL** (e.g., `https://maitri-backend.onrender.com`)

---

## Phase 2: Frontend Deployment (Vercel)

### Step 2.1: Prepare the Frontend
- ✅ `package.json` configured with Vite
- ✅ Build script: `npm run build`
- Create local `.env.local`:
  ```
  VITE_API_URL=http://localhost:5000
  ```

### Step 2.2: Update API Configuration
Your React components need to use the environment variable. Update your axios/fetch calls:

```javascript
// In your API files or components
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Usage example:
axios.post(`${API_URL}/api/auth/signup`, userData);
```

### Step 2.3: Deploy to Vercel
See [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) for detailed steps

**Key configurations:**
- Root Directory: `client`
- Build Command: `npm run build`
- Start Command: `npm start` (not needed for static site)
- Framework: Vite

### Step 2.4: Environment Variables on Vercel
In Vercel dashboard → Settings → Environment Variables:
```
VITE_API_URL=https://maitri-backend.onrender.com
```

---

## Phase 3: Post-Deployment Configuration

### 3.1: Update Backend's CLIENT_URL
After Vercel deployment, update Render environment variable:
1. Go to Render dashboard
2. Find your backend service
3. Go to Environment
4. Update `CLIENT_URL` to your Vercel URL (e.g., `https://maitri.vercel.app`)
5. Redeploy service

### 3.2: Test the Connection
1. Open your Vercel frontend URL
2. Open browser Developer Tools (F12)
3. Go to Console and Network tabs
4. Try to signup or use any API feature
5. Verify API calls go to your Render backend URL
6. Check for CORS errors

### 3.3: Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| API calls fail with 404 | Ensure VITE_API_URL doesn't have trailing slash |
| CORS error | Make sure CLIENT_URL on Render matches your Vercel domain |
| Build fails on Vercel | Run `npm run build` locally in client folder to test |
| Database connection fails | Check MongoDB Atlas IP whitelist includes Render IPs |
| Frontend shows blank | Check browser console for errors |

---

## Environment Variables Summary

### Backend (.env)
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
PORT=5000
CLIENT_URL=https://your-vercel-frontend.vercel.app
```

### Frontend (.env.local or Vercel)
```
VITE_API_URL=https://your-render-backend.onrender.com
```

---

## File Structure After Setup
```
maitri_student_app/
├── server/
│   ├── .env (not committed - local only)
│   ├── .env.example ✅
│   ├── package.json ✅ (updated)
│   ├── index.js ✅ (updated)
│   └── ...
├── client/
│   ├── .env.local (not committed - local only)
│   ├── .env.example ✅
│   ├── package.json
│   ├── vite.config.js
│   └── ...
├── RENDER_DEPLOYMENT.md ✅
├── VERCEL_DEPLOYMENT.md ✅
└── DEPLOYMENT_GUIDE.md ✅
```

---

## Next Steps

1. **Commit and push changes** to GitHub:
   ```bash
   git add .
   git commit -m "Prepare for Render and Vercel deployment"
   git push origin main
   ```

2. **Set up MongoDB Atlas** - Get your MONGO_URI

3. **Deploy Backend on Render** - Follow RENDER_DEPLOYMENT.md

4. **Copy Backend URL** from Render dashboard

5. **Deploy Frontend on Vercel** - Follow VERCEL_DEPLOYMENT.md

6. **Update environment variables** on both platforms

7. **Test the live application**

---

## Support Resources
- Render Docs: https://render.com/docs
- Vercel Docs: https://vercel.com/docs
- MongoDB Atlas: https://www.mongodb.com/docs/atlas/
