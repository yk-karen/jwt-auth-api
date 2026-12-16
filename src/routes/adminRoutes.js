
const express = require('express');
const router = express.Router();

const authenticateToken = require('../middleware/authMiddleware');
const authorize = require('../middleware/authorize');
const validate = require('../middleware/validate');

const {
    adminUserIdValidator,
    updateRoleValidator
} = require('../validators/adminValidators');

const {
    listUsers,
    changeUserRole
} = require('../controllers/adminController');

// All admin routes require authentication and admin authorization
router.use(authenticateToken, authorize('admin'));

// Get all users
router.get('/users', listUsers);

// Update a user's role
router.patch(
    '/users/:id/role',
    adminUserIdValidator,
    updateRoleValidator,
    validate,
    changeUserRole
);

module.exports = router;
