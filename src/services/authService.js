
const User = require('../models/userModel');
const LoginActivity = require('../models/loginActivityModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const ConflictError = require('../errors/ConflictError');
const UnauthorizedError = require('../errors/UnauthorizedError');

// Hashes the password before storing it.
const hashPassword = async (password) => {
    return await bcrypt.hash(password, 10);
};

// Handles user registration.
const registerUser = async (name, email, password) => {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new ConflictError('Email already registered');
    }

    const hashedPassword = await hashPassword(password);

    const newUser = new User({
        name,
        email,
        password: hashedPassword
    });

    await newUser.save();

    return {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
    };
};

// Handles user login.
const loginUser = async (email, password, userAgent, ipAddress) => {
    const user = await User.findOne({ email });

    const isPasswordCorrect = user
        ? await bcrypt.compare(password, user.password)
        : false;

    // Record every login attempt.
    await LoginActivity.create({
        userId: user ? user._id : null,
        email,
        success: isPasswordCorrect,
        userAgent,
        ipAddress
    });

    if (!user || !isPasswordCorrect) {
    const error = new UnauthorizedError('Invalid email or password');
    error.code = 'INVALID_CREDENTIALS';
    throw error;
    }

    // Update the last successful login time.
    user.lastLoginAt = new Date();
    await user.save();

    // Generate JWT with user ID and role.
    const token = jwt.sign(
        {
            sub: user._id.toString(),
            role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }    );

    return {
        token,
        expiresIn: 3600,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    };
};

module.exports = {
    registerUser,
    loginUser
};
