import express from 'express';
import { getAllSchemes, createScheme } from '../controllers/schemeController.js';

const router = express.Router();

router.get('/', getAllSchemes);
router.post('/', createScheme); // Optional: for admin to add schemes

export default router;

