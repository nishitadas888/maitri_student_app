# Render Backend Deployment Guide

## Prerequisites
- GitHub account with your repo pushed
- Render account (https://render.com)
- MongoDB Atlas account with a database URI

## Steps to Deploy Backend on Render

### 1. Prepare Your Repository
- Ensure your code is pushed to GitHub
- Make sure `.env` is in `.gitignore` (don't commit secrets)
- Your `package.json` has a `start` script (already done ✓)

### 2. Create New Web Service on Render
1. Go to https://render.com/dashboard
2. Click **+ New**
3. Select **Web Service**
4. Connect your GitHub repository
5. Choose the repository with your code

### 3. Configure the Service
- **Name**: `maitri-student-backend` (or your choice)
- **Environment**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Runtime Plan**: Free (or Starter if free is not available)

### 4. Add Environment Variables
In the **Environment** section, add:
```
MONGO_URI=mongodb+srv://username:password@your-cluster.mongodb.net/dbname
PORT=5000
CLIENT_URL=https://your-vercel-frontend-url.vercel.app
```

### 5. Deploy
Click **Create Web Service** and Render will automatically deploy your backend.

### 6. Get Your Backend URL
After deployment succeeds, you'll get a URL like:
```
https://maitri-student-backend.onrender.com
```

Copy this URL - you'll need it for your frontend.

## Troubleshooting
- **Build fails**: Check that `npm install` works locally
- **App crashes**: Check logs in Render dashboard for errors
- **Database connection error**: Verify MONGO_URI is correct and MongoDB Atlas allows Render's IP
- **Port error**: Render manages PORT automatically, don't hardcode it

## MongoDB Atlas - IP Whitelist
1. Go to MongoDB Atlas
2. Network Access
3. Add IP Address: Add `0.0.0.0/0` to allow all IPs (or specifically add Render's IPs)
