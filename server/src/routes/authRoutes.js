const express = require('express');
const {
  register,
  login,
  verifyEmail,
  resendVerification,
  getMe,
} = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);
router.post('/verify-email', authLimiter, verifyEmail);
router.post('/resend-verification', authLimiter, resendVerification);
router.get('/me', authenticate, getMe);

module.exports = router;
