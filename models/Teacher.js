const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  teacherId: {
    type: String,
    unique: true,
    required: true
  },
  department: {
    type: String,
    required: true
  },
  specialization: String,
  hireDate: {
    type: Date,
    default: Date.now
  },
  salary: Number,
  qualifications: [String]
}, {
  timestamps: true
});

module.exports = mongoose.model('Teacher', teacherSchema);