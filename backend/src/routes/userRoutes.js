import express from 'express';
import { updateUserLevel, getUserProfile } from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/profile', protect, getUserProfile);
router.patch('/level', protect, updateUserLevel);
router.patch('/:userId/level', protect, updateUserLevel); // Admin can update any user's level

export default router;
