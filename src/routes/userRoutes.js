
const express = require('express');
const router = express.Router();

const authenticateToken = require('../middleware/authMiddleware');
const authorize = require('../middleware/authorize');
const validate = require('../middleware/validate');

const {
    userIdValidator
} = require('../validators/userValidators');

const {
    getProfile,
    getSummary,
    getUserById
} = require('../controllers/userController');

// Get logged-in user's profile
router.get('/profile', authenticateToken, getProfile);

// Get account summary
router.get('/me/summary', authenticateToken, getSummary);



// Get a user by ID
router.get(
    '/:id',
    authenticateToken,
    userIdValidator,
    validate,
    getUserById
);

module.exports = router;
