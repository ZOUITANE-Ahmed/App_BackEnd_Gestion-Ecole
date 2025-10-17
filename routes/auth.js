const express = require('express');
const { register, login, getMe } = require('../Controllers/authController');
const { validateRegistration, validateLogin } = require('../Middleware/validation');
const { auth } = require('../Middleware/auth');

const router = express.Router();

router.post('/register', validateRegistration, register);
router.post('/login', validateLogin, login);
router.get('/me', auth, getMe);

module.exports = router;