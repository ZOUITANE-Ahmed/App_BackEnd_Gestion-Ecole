const express = require('express');
const { 
  getAllStudents, 
  getStudentById, 
  createStudent, 
  updateStudent, 
  deleteStudent 
} = require('../Controllers/studentController');
const { auth, authorize } = require('../Middleware/auth');
const { validateStudent } = require('../Middleware/validation');

const router = express.Router();

router.use(auth);

router.get('/', authorize('admin', 'teacher'), getAllStudents);
router.get('/:id', authorize('admin', 'teacher', 'student'), getStudentById);
router.post('/', authorize('admin'), validateStudent, createStudent);
router.put('/:id', authorize('admin'), updateStudent);
router.delete('/:id', authorize('admin'), deleteStudent);

module.exports = router;