# Next.js Trading Terminal

A modern trading terminal built with Next.js, React, and TypeScript, powered by **Polygon.io API** for real-time market data.

## 🚀 Features

- 📈 **Real-time Market Data** - Live stock quotes via Polygon.io
- 📊 **Options Trading Interface** - Browse and analyze options contracts
- 🎯 **Smart Order Entry** - Auto-fetch current prices when entering trades
- � **Market Status Tracking** - Live market open/close status
- � **Responsive Design** - Works on desktop and mobile
- ⚡ **Next.js App Router** - Modern React framework
- 🔥 **TypeScript Support** - Full type safety
- 🌐 **Real-time Updates** - Auto-refreshing market data
- 🚀 **Production Ready** - Deploy to Vercel + Render

## Architecture

- **Frontend**: Next.js 14 app with Polygon.io integration (deploy to Vercel)
- **Backend**: Express.js API for trade management (deploy to Render)
- **Market Data**: Polygon.io Stocks Advanced API ($199/month plan)
- **Real-time Features**: Live quotes, options data, market status

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Local Development

1. **Clone and install frontend dependencies**:
```bash
git clone <your-repo-url>
cd nextjs-trading-terminal
npm install
```

2. **Install backend dependencies**:
```bash
cd backend
npm install
```

3. **Start the backend server**:
```bash
cd backend
npm start
# Backend runs on http://localhost:5000
```

4. **Start the frontend (in a new terminal)**:
```bash
npm run dev
# Frontend runs on http://localhost:3000
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

### Backend Deployment (Render)

1. **Prepare your repository**:
   - Push your code to GitHub
   - Ensure the `/backend` folder contains all backend files

2. **Deploy to Render**:
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click "New" → "Web Service"
   - Connect your GitHub repository
   - Configure the service:
     - **Root Directory**: `backend`
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Environment**: Node
   
3. **Set Environment Variables** in Render:
   ```
   NODE_ENV=production
   FRONTEND_URL=https://your-vercel-app.vercel.app
   ```

4. **Deploy** - Render will provide you with a URL like:
   `https://your-trading-backend.onrender.com`

### Frontend Deployment (Vercel)

1. **Set Environment Variables** locally:
   ```bash
   # Create .env.local
   NEXT_PUBLIC_API_URL=https://your-trading-backend.onrender.com
   NEXT_PUBLIC_ENVIRONMENT=production
   ```

2. **Deploy to Vercel**:
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel auto-detects Next.js configuration
   
3. **Set Environment Variables** in Vercel:
   - Go to your project → Settings → Environment Variables
   - Add:
     ```
     NEXT_PUBLIC_API_URL=https://your-trading-backend.onrender.com
     NEXT_PUBLIC_ENVIRONMENT=production
     ```

4. **Deploy** - Vercel will provide you with a URL like:
   `https://your-trading-terminal.vercel.app`

### Post-Deployment

1. Update the `FRONTEND_URL` in your Render backend environment variables
2. Test the connection between frontend and backend
3. Both services should now be connected and working!

## Available Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production  
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Backend
- `npm start` - Start production server
- `npm run dev` - Start with nodemon (development)

## Project Structure

```
nextjs-trading-terminal/
├── src/                     # Frontend (Next.js)
│   ├── app/
│   │   ├── layout.tsx      # Root layout
│   │   ├── page.tsx        # Home page
│   │   └── globals.css     # Global styles
│   ├── components/
│   │   └── TradingPanel.tsx # Trading interface
│   └── lib/
│       └── api.ts          # API client
├── backend/                 # Backend (Express.js)
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   └── README.md           # Backend documentation
├── vercel.json             # Vercel configuration
└── package.json            # Frontend dependencies
```

## API Endpoints

The backend provides these endpoints:

- `GET /health` - Health check
- `GET /api/trades` - Get all trades
- `POST /api/trades` - Create a new trade
- `GET /api/trades/:id` - Get trade by ID
- `DELETE /api/trades/:id` - Delete a trade
- `GET /api/portfolio` - Get portfolio summary

## Technologies Used

### Frontend
- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **CSS** - Styling

### Backend
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security headers
- **Morgan** - HTTP request logger

## Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_ENVIRONMENT=development
```

### Backend (.env)
```
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://your-vercel-app.vercel.app
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test both frontend and backend
5. Submit a pull request

## License

MIT License
