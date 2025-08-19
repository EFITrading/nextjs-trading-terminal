# Trading Terminal Deployment Guide

## Quick Deployment Checklist

### 1. Backend Deployment (Render)

✅ **Repository Setup**
- [ ] Push code to GitHub
- [ ] Ensure `/backend` folder is properly structured

✅ **Render Configuration**
- [ ] Root Directory: `backend`
- [ ] Build Command: `npm install`
- [ ] Start Command: `npm start`
- [ ] Environment: Node

✅ **Environment Variables** (Add in Render dashboard)
```
NODE_ENV=production
FRONTEND_URL=https://your-app-name.vercel.app
```

✅ **Test Backend**
- [ ] Visit `https://your-backend.onrender.com/health`
- [ ] Should return: `{"status":"healthy",...}`

### 2. Frontend Deployment (Vercel)

✅ **Vercel Configuration**
- [ ] Import GitHub repository
- [ ] Auto-detects Next.js settings

✅ **Environment Variables** (Add in Vercel dashboard)
```
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com
NEXT_PUBLIC_ENVIRONMENT=production
```

✅ **Update Backend CORS**
- [ ] Update `FRONTEND_URL` in Render with your Vercel URL

✅ **Test Frontend**
- [ ] Visit your Vercel URL
- [ ] Check API connection status (should show 🟢 API Connected)

## Common Issues & Solutions

### Backend Issues
- **CORS Error**: Ensure `FRONTEND_URL` matches your Vercel domain
- **Health Check Fails**: Verify backend is running on correct PORT
- **Build Fails**: Check all dependencies are in backend/package.json

### Frontend Issues
- **API Disconnected**: Check `NEXT_PUBLIC_API_URL` environment variable
- **Build Fails**: Ensure TypeScript types are correct
- **Styling Issues**: Verify CSS imports are working

## Production URLs
- **Frontend**: https://your-app-name.vercel.app
- **Backend**: https://your-backend-name.onrender.com
- **API Health**: https://your-backend-name.onrender.com/health

## Local Development URLs
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000
- **API Health**: http://localhost:5000/health
