
// Imports Express so we can create routes.
const express = require('express');

// Creates a router to manage authentication-related routes.
const router = express.Router();

// Imports the register and login controller functions.
const { register, login } = require('../controllers/authController');

// Handles POST requests for user registration.
router.post('/register', register);

// Handles POST requests for user login.
router.post('/login', login);

// Makes these routes available to app.js.
module.exports = router;
