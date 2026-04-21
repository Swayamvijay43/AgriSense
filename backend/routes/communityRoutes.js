import express from 'express';
import { getAllPosts, createPost, likePost, addComment } from '../controllers/communityController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getAllPosts);
router.post('/', protect, createPost);
router.post('/:postId/like', protect, likePost);
router.post('/:postId/comment', protect, addComment);

export default router;

