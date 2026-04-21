import express from 'express';
import multer from 'multer';
import { predictCrop, detectDisease } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }
});

router.post('/recommend', protect, predictCrop);
router.post('/disease/detect', protect, upload.single('image'), detectDisease);

export default router;
