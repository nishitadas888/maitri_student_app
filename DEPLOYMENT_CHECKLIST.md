# Deployment Checklist

## Backend (Render) Setup

### Pre-Deployment
- [ ] MongoDB Atlas account created
- [ ] MongoDB cluster created
- [ ] Database user created (username + password)
- [ ] Connection string obtained (MONGO_URI)
- [ ] IP whitelist updated in MongoDB (add 0.0.0.0/0)
- [ ] GitHub repository created and code pushed
- [ ] `.env` file in `.gitignore`
- [ ] Render account created

### On Render Dashboard
- [ ] New Web Service created
- [ ] GitHub repository connected
- [ ] Service name set (e.g., `maitri-backend`)
- [ ] Environment: Node selected
- [ ] Build Command: `npm install`
- [ ] Start Command: `npm start`
- [ ] Environment Variables Added:
  - [ ] `MONGO_URI=...`
  - [ ] `PORT=5000`
  - [ ] `CLIENT_URL=http://localhost:3000` (temporary)
- [ ] Web Service deployed
- [ ] Backend URL copied (e.g., `https://maitri-backend.onrender.com`)

### Post-Render Deployment
- [ ] Test backend direct URL in browser (should show welcome message)
- [ ] Check logs for errors in Render dashboard
- [ ] Verify MongoDB connection successful

---

## Frontend (Vercel) Setup

### Pre-Deployment
- [ ] Vercel account created
- [ ] React code in `client/` folder
- [ ] `package.json` verified with build script
- [ ] API calls configured for environment variables
- [ ] GitHub repository with latest code pushed

### On Vercel Dashboard
- [ ] New Project created
- [ ] GitHub repository connected
- [ ] Root Directory: `client`
- [ ] Framework: Vite (auto-detected)
- [ ] Build Command: `npm run build`
- [ ] Environment Variables Added:
  - [ ] `VITE_API_URL=http://localhost:5000` (will update)
- [ ] Project deployed
- [ ] Frontend URL copied (e.g., `https://maitri.vercel.app`)

### Post-Vercel Deployment
- [ ] Frontend loads in browser
- [ ] Check browser console for errors
- [ ] Update Vercel environment variable: `VITE_API_URL=https://maitri-backend.onrender.com`
- [ ] Redeploy frontend on Vercel

---

## Cross-Service Configuration

### Update Backend (Render)
- [ ] Go to Render dashboard
- [ ] Edit environment variable: `CLIENT_URL=https://your-vercel-domain.vercel.app`
- [ ] Redeploy backend service
- [ ] Wait for deployment to complete

### Test Integration
- [ ] Open frontend URL in browser
- [ ] Open Developer Tools (F12)
- [ ] Go to Network tab
- [ ] Trigger an API call (e.g., signup)
- [ ] Verify request goes to Render backend
- [ ] Check response is successful (200/201)
- [ ] Verify no CORS errors in Console

---

## Troubleshooting

If things don't work:

### Backend Issues
1. Check Render logs for error messages
2. Verify MONGO_URI is correct format
3. Verify MongoDB IP whitelist includes Render
4. Test local `npm start` works before deploying

### Frontend Issues
1. Check Vercel logs for build errors
2. Verify `npm run build` works locally
3. Check browser console for API errors
4. Verify VITE_API_URL doesn't have trailing slash

### Integration Issues
1. Verify both services are deployed and running
2. Check CORS configuration on backend
3. Verify CLIENT_URL and VITE_API_URL match domains exactly
4. Clear browser cache and hard refresh (Ctrl+Shift+R)

---

## Long-term Maintenance

- [ ] Set up Render auto-redeploy on GitHub push
- [ ] Monitor Render logs for errors
- [ ] Monitor Vercel build logs
- [ ] Set up error tracking (optional: Sentry)
- [ ] Backup MongoDB regularly
- [ ] Keep dependencies updated
