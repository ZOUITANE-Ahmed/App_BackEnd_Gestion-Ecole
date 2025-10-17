const Student = require('../models/Student');
const User = require('../models/User');

// Récupérer tous les étudiants
exports.getAllStudents = async (req, res, next) => {
  try {
    const students = await Student.find()
      .populate('user', 'email profile')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    next(error);
  }
};

// Récupérer un étudiant par ID
exports.getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id)
      .populate('user', 'email profile');

    if (!student) {
      return res.status(404).json({ message: 'Étudiant non trouvé' });
    }

    res.json({
      success: true,
      data: student
    });
  } catch (error) {
    next(error);
  }
};

// Créer un étudiant
exports.createStudent = async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    
    await student.populate('user', 'email profile');

    res.status(201).json({
      success: true,
      data: student
    });
  } catch (error) {
    next(error);
  }
};

// Mettre à jour un étudiant
exports.updateStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('user', 'email profile');

    if (!student) {
      return res.status(404).json({ message: 'Étudiant non trouvé' });
    }

    res.json({
      success: true,
      data: student
    });
  } catch (error) {
    next(error);
  }
};

// Supprimer un étudiant
exports.deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    
    if (!student) {
      return res.status(404).json({ message: 'Étudiant non trouvé' });
    }

    // Supprimer également l'utilisateur associé
    await User.findByIdAndDelete(student.user);
    await Student.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Étudiant supprimé avec succès'
    });
  } catch (error) {
    next(error);
  }
};