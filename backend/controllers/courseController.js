import Course from '../models/Course.js';
import User from '../models/User.js';

// @desc    Get all courses
// @route   GET /api/courses
// @access  Public
export const getCourses = async (req, res, next) => {
  try {
    const courses = await Course.find({}).sort({ createdAt: -1 });
    res.json({ status: 'success', results: courses.length, data: courses });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new course
// @route   POST /api/courses
// @access  Private/Admin
export const createCourse = async (req, res, next) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json({ status: 'success', data: course });
  } catch (error) {
    next(error);
  }
};

// @desc    Get course by id
// @route   GET /api/courses/:id
// @access  Public
export const getCourseById = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404);
      throw new Error('Course not found');
    }
    res.json({ status: 'success', data: course });
  } catch (error) {
    next(error);
  }
};

// @desc    Update course
// @route   PUT /api/courses/:id
// @access  Private/Admin
export const updateCourse = async (req, res, next) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!course) {
      res.status(404);
      throw new Error('Course not found');
    }
    res.json({ status: 'success', data: course });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete course
// @route   DELETE /api/courses/:id
// @access  Private/Admin
export const deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404);
      throw new Error('Course not found');
    }
    await course.deleteOne();
    res.json({ status: 'success', message: 'Course deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Enroll user in a course
// @route   POST /api/courses/:id/enroll
// @access  Private
export const enrollCourse = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const courseId = req.params.id;

    // Find the course
    const course = await Course.findById(courseId);
    if (!course) {
      res.status(404);
      throw new Error('Course not found');
    }

    // Find the user
    const user = await User.findById(userId);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    // Check if user is already enrolled
    const isEnrolled = user.enrolledCourses.some(ec => ec.courseId.toString() === courseId.toString());
    if (isEnrolled) {
      res.status(400);
      throw new Error('User is already enrolled in this course');
    }

    // Add course to user's enrolledCourses
    user.enrolledCourses.push({
      courseId,
      status: 'enrolled',
      progress: 0,
      enrolledDate: new Date(),
    });

    // Add user to course's enrolledUsers
    course.enrolledUsers.push({
      userId,
      enrolledDate: new Date(),
    });

    await user.save();
    await course.save();

    res.json({
      status: 'success',
      message: 'Successfully enrolled in course',
      data: {
        course,
        user,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update course progress
// @route   PUT /api/courses/:id/progress
// @access  Private
export const updateCourseProgress = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const courseId = req.params.id;
    const { progress } = req.body;

    if (progress < 0 || progress > 100) {
      res.status(400);
      throw new Error('Progress must be between 0 and 100');
    }

    // Find the user
    const user = await User.findById(userId);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    // Find the enrolled course
    const enrolledCourse = user.enrolledCourses.find(ec => ec.courseId.toString() === courseId.toString());
    if (!enrolledCourse) {
      res.status(400);
      throw new Error('User is not enrolled in this course');
    }

    // Update progress
    enrolledCourse.progress = progress;

    // If progress reaches 100%, mark as completed
    if (progress === 100) {
      enrolledCourse.status = 'completed';
      enrolledCourse.completedDate = new Date();
    } else if (progress > 0) {
      enrolledCourse.status = 'inProgress';
    }

    await user.save();

    res.json({
      status: 'success',
      message: 'Progress updated successfully',
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's enrolled courses with details
// @route   GET /api/courses/user/enrolled
// @access  Private
export const getUserEnrolledCourses = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).populate({
      path: 'enrolledCourses.courseId',
      model: 'Course',
    });

    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    const enrolledCourses = user.enrolledCourses;
    const enrolled = enrolledCourses.filter(ec => ec.status === 'enrolled');
    const inProgress = enrolledCourses.filter(ec => ec.status === 'inProgress');
    const completed = enrolledCourses.filter(ec => ec.status === 'completed');

    res.json({
      status: 'success',
      data: {
        enrolledCourses,
        enrolled: { count: enrolled.length, courses: enrolled },
        inProgress: { count: inProgress.length, courses: inProgress },
        completed: { count: completed.length, courses: completed },
      },
    });
  } catch (error) {
    next(error);
  }
};
