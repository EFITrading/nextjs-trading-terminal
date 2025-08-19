# 🚀 Render Deployment Fix

## Issue
Render is looking for backend at `/opt/render/project/src/backend` but it's actually at `/opt/render/project/backend`

## Quick Fix

### Method 1: Dashboard Settings
1. Go to [Render Dashboard](https://dashboard.render.com)
2. Find your backend service
3. Click Settings
4. Change "Root Directory" from `src/backend` to `backend`
5. Save & Redeploy

### Method 2: Use render.yaml (Recommended)
The `render.yaml` file is already created with correct settings:

```yaml
services:
  - type: web
    name: trading-terminal-backend
    rootDir: backend  # ✅ Correct path
    buildCommand: npm install
    startCommand: npm start
```

## Environment Variables Needed
- `POLYGON_API_KEY`: kjZ4aLJbqHsEhWGOjWMBthMvwDLKd4wf
- `NODE_ENV`: production
- `PORT`: 10000

## Verification
Run: `node verify-deployment.js` to check project structure

## Current Status
- ✅ Backend files exist at correct location
- ✅ package.json has correct start command
- ✅ render.yaml created with proper configuration
- ❌ Render service pointing to wrong directory

## Next Steps
1. Fix Render root directory setting
2. Redeploy service
3. Verify deployment at https://your-service.onrender.com
