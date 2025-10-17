const Teacher = require('../models/Teacher');
const User = require('../models/User');

// Récupérer tous les enseignants
exports.getAllTeachers = async (req, res, next) => {
  try {
    const teachers = await Teacher.find()
      .populate('user', 'email profile')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: teachers.length,
      data: teachers
    });
  } catch (error) {
    next(error);
  }
};

// Récupérer un enseignant par ID
exports.getTeacherById = async (req, res, next) => {
  try {
    const teacher = await Teacher.findById(req.params.id)
      .populate('user', 'email profile');

    if (!teacher) {
      return res.status(404).json({ message: 'Enseignant non trouvé' });
    }

    res.json({
      success: true,
      data: teacher
    });
  } catch (error) {
    next(error);
  }
};

// Créer un enseignant
exports.createTeacher = async (req, res, next) => {
  try {
    const teacher = await Teacher.create(req.body);
    
    await teacher.populate('user', 'email profile');

    res.status(201).json({
      success: true,
      data: teacher
    });
  } catch (error) {
    next(error);
  }
};

// Mettre à jour un enseignant
exports.updateTeacher = async (req, res, next) => {
  try {
    const teacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('user', 'email profile');

    if (!teacher) {
      return res.status(404).json({ message: 'Enseignant non trouvé' });
    }

    res.json({
      success: true,
      data: teacher
    });
  } catch (error) {
    next(error);
  }
};

// Supprimer un enseignant
exports.deleteTeacher = async (req, res, next) => {
  try {
    const teacher = await Teacher.findById(req.params.id);
    
    if (!teacher) {
      return res.status(404).json({ message: 'Enseignant non trouvé' });
    }

    // Supprimer également l'utilisateur associé
    await User.findByIdAndDelete(teacher.user);
    await Teacher.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Enseignant supprimé avec succès'
    });
  } catch (error) {
    next(error);
  }
};