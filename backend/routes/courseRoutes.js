import express from 'express';
import {
  getCourses,
  createCourse,
  getCourseById,
  updateCourse,
  deleteCourse,
  enrollCourse,
  updateCourseProgress,
  getUserEnrolledCourses
} from '../controllers/courseController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.route('/').get(getCourses).post(protect, admin, createCourse);
router.get('/user/enrolled', protect, getUserEnrolledCourses);
router.post('/:id/enroll', protect, enrollCourse);
router.put('/:id/progress', protect, updateCourseProgress);
router.route('/:id').get(getCourseById).put(protect, admin, updateCourse).delete(protect, admin, deleteCourse);

export default router;
