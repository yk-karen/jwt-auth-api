// Imports Express so we can create routes.
const express = require('express');

// Creates a router to manage authentication-related routes.
const router = express.Router();

// Imports the register and login controller functions.
const { register, login } = require('../controllers/authController');

// Imports validation middleware.
const validate = require('../middleware/validate');

// Imports registration and login validation rules.
const {
    registerValidator,
    loginValidator
} = require('../validators/authValidators');

// Handles POST requests for user registration.
router.post('/register', registerValidator, validate, register);

// Handles POST requests for user login.
router.post('/login', loginValidator, validate, login);

// Makes these routes available to app.js.
module.exports = router;