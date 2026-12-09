import User from '../models/User.js';
import { AppError } from '../utils/errorHandler.js';

export const updateUserLevel = async (req, res, next) => {
  try {
    const { level } = req.body;
    const userId = req.params.userId || req.user._id;

    if (!['beginner', 'intermediate', 'advanced'].includes(level)) {
      throw new AppError('Invalid level', 400);
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { level },
      { new: true, runValidators: true }
    );

    if (!user) {
      throw new AppError('User not found', 404);
    }

    res.json({
      success: true,
      message: 'Level updated successfully',
      user
    });
  } catch (error) {
    next(error);
  }
};

export const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    
    res.json({
      success: true,
      user
    });
  } catch (error) {
    next(error);
  }
};
