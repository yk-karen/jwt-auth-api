
// Imports Express to create a router.
const express = require('express');

// Creates a router to manage user-related routes.
const router = express.Router();

// Imports the authentication middleware.
// It checks whether the request contains a valid JWT.
const authenticateToken = require('../middleware/authMiddleware');

// Imports the controller that retrieves the user's profile.
const { getProfile } = require('../controllers/userController');

// Creates a GET route for the user's profile.
// First, authenticateToken checks the JWT.
// If authentication succeeds, next() passes control to getProfile.
router.get('/profile', authenticateToken, getProfile);

// Makes the user routes available to app.js.
module.exports = router;
