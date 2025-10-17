const mongoose = require('mongoose');

const gradeSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  grade: {
    type: Number,
    required: true,
    min: 0,
    max: 20
  },
  semester: {
    type: String,
    required: true
  },
  comments: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Grade', gradeSchema);