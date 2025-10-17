const express = require('express');
const { 
  getAllCourses, 
  getCourseById, 
  createCourse, 
  updateCourse, 
  deleteCourse,
  enrollStudent 
} = require('../Controllers/courseController');
const { auth, authorize } = require('../Middleware/auth');

const router = express.Router();

router.use(auth);

router.get('/', getAllCourses);
router.get('/:id', getCourseById);
router.post('/', authorize('admin', 'teacher'), createCourse);
router.put('/:id', authorize('admin', 'teacher'), updateCourse);
router.delete('/:id', authorize('admin'), deleteCourse);
router.post('/:id/enroll', authorize('admin', 'teacher'), enrollStudent);

module.exports = router;