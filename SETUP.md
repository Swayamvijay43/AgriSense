# AgriSense Setup Guide

## Quick Start

### 1. Backend Setup

Navigate to the `backend` directory and create a `.env` file with the following content:

```env
# MongoDB Connection String
MONGO_URI=mongodb://localhost:27017/agrisense
# Or use MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/agrisense

# JWT Secret (Change this to a random string in production)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Server Port
PORT=5000

# OpenWeatherMap API Key
# Get your free API key from: https://openweathermap.org/api
OPENWEATHER_API_KEY=your-openweathermap-api-key-here
```

Then install dependencies and start the server:

```bash
cd backend
npm install
npm run dev
```

### 2. Frontend Setup

Navigate to the `frontend` directory and install dependencies:

```bash
cd frontend
npm install
npm run dev
```

### 3. Getting an OpenWeatherMap API Key

1. Visit [https://openweathermap.org/api](https://openweathermap.org/api)
2. Sign up for a free account (allows 60 calls/minute)
3. Navigate to "API keys" in your account dashboard
4. Copy your API key
5. Add it to `backend/.env` as `OPENWEATHER_API_KEY`

### 4. Database Setup

Make sure MongoDB is running locally, or update `MONGO_URI` in `.env` to point to your MongoDB Atlas cluster.

The application will automatically create the database and collections when you start using it.

## Testing the Application

1. Start both backend and frontend servers
2. Open `http://localhost:3000` in your browser
3. Register a new account (make sure to provide location coordinates)
4. Once logged in, you'll see the dashboard with weather data
5. Explore Community, Marketplace, and Government Schemes pages

## Troubleshooting

### Weather not loading?
- Ensure `OPENWEATHER_API_KEY` is correctly set in `backend/.env`
- Verify user has location coordinates in their profile
- Check backend console for API errors

### Database connection errors?
- Ensure MongoDB is running (if using local instance)
- Verify `MONGO_URI` in `.env` is correct
- Check network connectivity (if using Atlas)

### Frontend can't connect to backend?
- Ensure backend is running on port 5000
- Check `vite.config.js` proxy configuration
- Verify CORS is enabled in backend

