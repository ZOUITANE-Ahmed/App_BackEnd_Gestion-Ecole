const { body, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      message: 'Erreur de validation',
      errors: errors.array() 
    });
  }
  next();
};

// Validation pour l'inscription
const validateRegistration = [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('role').isIn(['admin', 'teacher', 'student']),
  handleValidationErrors
];

// Validation pour la connexion
const validateLogin = [
  body('email').isEmail().normalizeEmail(),
  body('password').exists(),
  handleValidationErrors
];

// Validation pour les étudiants
const validateStudent = [
  body('studentId').notEmpty(),
  body('class').notEmpty(),
  body('profile.firstName').notEmpty(),
  body('profile.lastName').notEmpty(),
  handleValidationErrors
];

module.exports = {
  validateRegistration,
  validateLogin,
  validateStudent
};