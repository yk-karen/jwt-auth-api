
const { registerUser, loginUser } = require('../services/authService');

// Handles user registration requests.
const register = async (req, res) => {
    const { name, email, password } = req.body;

    const user = await registerUser(
        name.trim(),
        email.trim().toLowerCase(),
        password
    );

    return res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: user
    });
};

// Handles user login requests.
const login = async (req, res) => {
    const { email, password } = req.body;

    const result = await loginUser(
        email.trim().toLowerCase(),
        password,
        req.get('User-Agent'),
        req.ip
    );

    return res.status(200).json({
        success: true,
        message: 'Login successful',
        data: result
    });
};

// Makes the registration and login controllers available to routes.
module.exports = {
    register,
    login
};
