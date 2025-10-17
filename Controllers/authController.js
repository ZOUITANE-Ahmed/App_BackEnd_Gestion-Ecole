const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');

// Générer le token JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

// Inscription
exports.register = async (req, res, next) => {
  try {
    const { email, password, role, profile, additionalInfo } = req.body;

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Cet email est déjà utilisé' });
    }

    // Créer l'utilisateur
    const user = await User.create({
      email,
      password,
      role,
      profile
    });

    // Créer le profil spécifique selon le rôle
    if (role === 'student') {
      await Student.create({
        user: user._id,
        studentId: additionalInfo.studentId,
        class: additionalInfo.class,
        dateOfBirth: additionalInfo.dateOfBirth,
        address: additionalInfo.address,
        parentInfo: additionalInfo.parentInfo
      });
    } else if (role === 'teacher') {
      await Teacher.create({
        user: user._id,
        teacherId: additionalInfo.teacherId,
        department: additionalInfo.department,
        specialization: additionalInfo.specialization,
        qualifications: additionalInfo.qualifications
      });
    }

    // Générer le token
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        profile: user.profile
      }
    });
  } catch (error) {
    next(error);
  }
};

// Connexion
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Vérifier si l'email et le mot de passe sont fournis
    if (!email || !password) {
      return res.status(400).json({ message: 'Email et mot de passe requis' });
    }

    // Vérifier si l'utilisateur existe
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ message: 'Identifiants invalides' });
    }

    // Vérifier le mot de passe
    const isPasswordCorrect = await user.correctPassword(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(401).json({ message: 'Identifiants invalides' });
    }

    // Générer le token
    const token = generateToken(user._id);

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        profile: user.profile
      }
    });
  } catch (error) {
    next(error);
  }
};

// Profil utilisateur
exports.getMe = async (req, res, next) => {
  try {
    let userInfo = {};

    // Récupérer les informations spécifiques selon le rôle
    if (req.user.role === 'student') {
      userInfo = await Student.findOne({ user: req.user._id })
        .populate('user', 'email profile');
    } else if (req.user.role === 'teacher') {
      userInfo = await Teacher.findOne({ user: req.user._id })
        .populate('user', 'email profile');
    } else {
      userInfo = req.user;
    }

    res.json({
      success: true,
      data: userInfo
    });
  } catch (error) {
    next(error);
  }
};