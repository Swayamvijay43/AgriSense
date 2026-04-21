import express from 'express';
import { getCurrentWeather, getWeatherOverview } from '../controllers/weatherController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getWeatherOverview);
router.get('/current', protect, getCurrentWeather);

export default router;

