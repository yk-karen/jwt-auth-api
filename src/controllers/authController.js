// Imports the registration and login functions from authService.js.
const { registerUser, loginUser } = require('../services/authService');

// Handles user registration requests.
const register = async (req, res) => {
    try {
        // Reads name, email and password from the request body.
        const { name, email, password } = req.body || {};

        // Checks whether all required fields are provided.
        if (
            typeof name !== 'string' || !name.trim() ||
            typeof email !== 'string' || !email.trim() ||
            typeof password !== 'string' || !password
        ) {
            return res.status(400).json({
                success: false,
                message: 'Name, email and password are required'
            });
        }

        // Checks whether the email has a valid basic format.
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.trim())) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid email address'
            });
        }

        // Checks whether the password contains at least 8 characters.
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'Password must be at least 8 characters long'
            });
        }

        // Calls the registration function from authService.js.
        const user = await registerUser(
            name.trim(),
            email.trim().toLowerCase(),
            password
        );

        // Sends a successful registration response.
        return res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: user
        });

    } catch (error) {
        // Handles attempts to register with an existing email.
        if (error.message === 'Email already registered' || error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: 'Email already registered'
            });
        }

        // Displays unexpected errors in the server terminal.
        console.error('Registration error:', error.message);

        // Sends a general server error response.
        return res.status(500).json({
            success: false,
            message: 'Something went wrong during registration'
        });
    }
};


// Handles user login requests.
const login = async (req, res) => {
    try {
        // Reads email and password from the request body.
        const { email, password } = req.body || {};

        // Checks whether both fields are provided.
        if (
            typeof email !== 'string' || !email.trim() ||
            typeof password !== 'string' || !password
        ) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            });
        }

        // Checks whether the email has a valid basic format.
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.trim())) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid email address'
            });
        }

        // Calls the login function from authService.js.
        const result = await loginUser(
            email.trim().toLowerCase(),
            password
        );

        // Sends the JWT token and user details after successful login.
        return res.status(200).json({
            success: true,
            message: 'Login successful',
            data: result
        });

    } catch (error) {
        // Handles incorrect email or password.
        if (error.message === 'Invalid email or password') {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Displays unexpected errors in the server terminal.
        console.error('Login error:', error.message);

        // Sends a general server error response.
        return res.status(500).json({
            success: false,
            message: 'Something went wrong during login'
        });
    }
};


// Makes the registration and login controllers available to the routes.
module.exports = {
    register,
    login
};