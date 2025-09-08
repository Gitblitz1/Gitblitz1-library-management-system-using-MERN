const express = require('express');
const {
    register,
    login,
    getMe,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const {
    registerValidation,
    loginValidation,
} = require('../utils/validationSchemas');
const { handleValidationErrors } = require('../middleware/validationMiddleware');

const router = express.Router();

router.post(
    '/register',
    registerValidation,
    handleValidationErrors,
    register
);

router.post(
    '/login',
    loginValidation,
    handleValidationErrors,
    login
);

router.get('/me', protect, getMe);

module.exports = router;