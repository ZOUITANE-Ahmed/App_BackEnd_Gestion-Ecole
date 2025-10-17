const Course = require('../models/Course');

// Récupérer tous les cours
exports.getAllCourses = async (req, res, next) => {
  try {
    const courses = await Course.find()
      .populate('teacher', 'user')
      .populate('teacher.user', 'profile')
      .populate('enrolledStudents', 'studentId user')
      .populate('enrolledStudents.user', 'profile')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: courses.length,
      data: courses
    });
  } catch (error) {
    next(error);
  }
};

// Récupérer un cours par ID
exports.getCourseById = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('teacher', 'user')
      .populate('teacher.user', 'profile')
      .populate('enrolledStudents', 'studentId user')
      .populate('enrolledStudents.user', 'profile');

    if (!course) {
      return res.status(404).json({ message: 'Cours non trouvé' });
    }

    res.json({
      success: true,
      data: course
    });
  } catch (error) {
    next(error);
  }
};

// Créer un cours
exports.createCourse = async (req, res, next) => {
  try {
    const course = await Course.create(req.body);
    
    await course.populate('teacher', 'user');
    await course.populate('teacher.user', 'profile');

    res.status(201).json({
      success: true,
      data: course
    });
  } catch (error) {
    next(error);
  }
};

// Mettre à jour un cours
exports.updateCourse = async (req, res, next) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
    .populate('teacher', 'user')
    .populate('teacher.user', 'profile')
    .populate('enrolledStudents', 'studentId user')
    .populate('enrolledStudents.user', 'profile');

    if (!course) {
      return res.status(404).json({ message: 'Cours non trouvé' });
    }

    res.json({
      success: true,
      data: course
    });
  } catch (error) {
    next(error);
  }
};

// Supprimer un cours
exports.deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return res.status(404).json({ message: 'Cours non trouvé' });
    }

    res.json({
      success: true,
      message: 'Cours supprimé avec succès'
    });
  } catch (error) {
    next(error);
  }
};

// Inscrire un étudiant à un cours
exports.enrollStudent = async (req, res, next) => {
  try {
    const { studentId } = req.body;
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: 'Cours non trouvé' });
    }

    // Vérifier si l'étudiant est déjà inscrit
    if (course.enrolledStudents.includes(studentId)) {
      return res.status(400).json({ message: 'Étudiant déjà inscrit à ce cours' });
    }

    course.enrolledStudents.push(studentId);
    await course.save();

    await course.populate('enrolledStudents', 'studentId user');
    await course.populate('enrolledStudents.user', 'profile');

    res.json({
      success: true,
      data: course
    });
  } catch (error) {
    next(error);
  }
};