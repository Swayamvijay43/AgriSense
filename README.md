# AgriSense - AI Smart Farming Platform

AgriSense is an AI-based smart farming assistant that provides personalized crop recommendations, disease detection, and market insights to improve farmers' productivity and profitability.

## Tech Stack

- **Frontend:** React.js (Vite), Tailwind CSS, Lucide-React, Axios, React Router DOM
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT & bcryptjs
- **External APIs:** OpenWeatherMap API

## Features

- Landing page with smart farming overview and six AI/decision-support feature cards
- JWT auth with protected dashboard and feature pages
- Crop recommendation workflow with soil and climate inputs
- Disease detection upload flow with ML-service fallback support
- Weather intelligence page with current conditions, forecast, farming alert, and pest risk
- Market analysis page with mock crop prices, trend chart, and profit calculator
- AI chat assistant with OpenAI support and safe fallback responses
- Existing community, schemes, marketplace, and profile pages remain available

## Project Structure

```
AgriSense/
├── backend/
│   ├── controllers/      # Route controllers
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── server.js        # Express server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React context (Auth)
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## Database Models

### User
- `name`, `email`, `password`, `role` (Farmer/Expert)
- `city`, `location` ({ lat, lon }), `farmSize`, `soilType`

### Product (Marketplace)
- `name`, `price`, `category` (Seeds/Tools/Fertilizer)
- `sellerId`, `description`, `image`

### Post (Community)
- `content`, `authorId`, `likes`, `comments[]`, `createdAt`

### Scheme (Government)
- `title`, `ministry`, `description`, `officialLink`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user (requires location)
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### Crop / Disease
- `POST /api/crop/recommend` - Get crop recommendation (protected)
- `POST /api/crop/disease/detect` - Upload image and detect disease (protected)

### Weather
- `GET /api/weather/current` - Get current weather for logged-in user (protected)
- `GET /api/weather?city=NAME` - Get current weather + forecast for a city or current user location (protected)

### Market
- `GET /api/market/prices` - Return crop price table, chart series, and market alerts (protected)

### Chat
- `POST /api/chat` - Send a farming question and receive an AI answer (protected)

### Schemes
- `GET /api/schemes` - Get all government schemes
- `POST /api/schemes` - Create new scheme (admin)

### Marketplace
- `GET /api/products` - Get all products (optional ?category= filter)
- `POST /api/products` - Create new product (protected)

### Community
- `GET /api/community` - Get all posts
- `POST /api/community` - Create new post (protected)
- `POST /api/community/:postId/like` - Like/unlike post (protected)
- `POST /api/community/:postId/comment` - Add comment (protected)

### Legacy AI Routes
- `POST /api/ai/predict-crop`
- `POST /api/ai/detect-disease`

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- OpenWeatherMap API key

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Configure `.env` file:
```env
MONGO_URI=mongodb://localhost:27017/agrisense
JWT_SECRET=your-super-secret-jwt-key
PORT=5000
OPENWEATHER_API_KEY=your-openweathermap-api-key
```

5. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Environment Variables

### Backend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/agrisense` |
| `JWT_SECRET` | Secret key for JWT tokens | `your-secret-key` |
| `PORT` | Server port | `5000` |
| `OPENWEATHER_API_KEY` | OpenWeatherMap API key | Get from [openweathermap.org](https://openweathermap.org/api) |
| `OPENAI_API_KEY` | Optional key for AI chat | `sk-...` |
| `ML_SERVICE_URL` | Optional FastAPI ML service base URL | `http://localhost:8000` |

### Frontend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Optional API base URL for production or non-proxied local runs | `http://localhost:5000` |

## Getting OpenWeatherMap API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to API keys section
4. Copy your API key and add it to `backend/.env`

## Notes

- Weather uses OpenWeatherMap when a valid API key is configured and falls back to Open-Meteo for local development.
- Crop recommendation, disease detection, and chat are built to use external AI/ML services when configured, with local fallback behavior so the UI remains usable.
- Frontend now uses `recharts` for market trends and `react-dropzone` for disease image upload.

## Development Notes

- Backend uses ES6 modules (`type: "module"` in package.json)
- Frontend uses Vite for fast development
- Axios is configured with proxy in `vite.config.js` for API calls
- All API responses follow consistent JSON format

## License

ISC

