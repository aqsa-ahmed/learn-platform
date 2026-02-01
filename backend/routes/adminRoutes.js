import express from 'express';
import {
  adminLogin,
  getAdminStats,
  getAllUsers,
  deleteUser,
  toggleUserStatus
} from '../controllers/adminController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// Public route
router.post('/login', adminLogin);

// Protected admin routes
router.get('/stats', protect, admin, getAdminStats);
router.get('/users', protect, admin, getAllUsers);
router.delete('/users/:id', protect, admin, deleteUser);
router.put('/users/:id/toggle-status', protect, admin, toggleUserStatus);

export default router;