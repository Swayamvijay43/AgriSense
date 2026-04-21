import express from 'express';
import multer from 'multer';
import { predictCrop, detectDisease } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Configure multer for image uploads
const storage = multer.memoryStorage();
const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

router.post('/predict-crop', protect, predictCrop);
router.post('/detect-disease', protect, upload.single('image'), detectDisease);

export default router;

