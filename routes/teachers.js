const express = require('express');
const { 
  getAllTeachers, 
  getTeacherById, 
  createTeacher, 
  updateTeacher, 
  deleteTeacher 
} = require('../Controllers/teacherController');
const { auth, authorize } = require('../Middleware/auth');

const router = express.Router();

router.use(auth);

router.get('/', authorize('admin', 'teacher'), getAllTeachers);
router.get('/:id', authorize('admin', 'teacher'), getTeacherById);
router.post('/', authorize('admin'), createTeacher);
router.put('/:id', authorize('admin'), updateTeacher);
router.delete('/:id', authorize('admin'), deleteTeacher);

module.exports = router;