const User = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Hashes the password before storing it in the database.
const hashPassword = async (password) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    return hashedPassword;
};

// Handles user registration.
const registerUser = async (name, email, password) => {

    // Checks whether the email is already registered.
    const existingUser = await User.findOne({ email: email });

    if (existingUser) {
        throw new Error('Email already registered');
    }

    // Hashes the password.
    const hashedPassword = await hashPassword(password);

    // Creates a new user.
    const newUser = new User({
        name: name,
        email: email,
        password: hashedPassword
    });

    // Saves the user in MongoDB.
    await newUser.save();

    // Returns user details without the password.
    return {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email
    };
};

// Handles user login.
const loginUser = async (email, password) => {

    // Finds the user using their email.
    const user = await User.findOne({ email: email });

    // Checks whether the user exists.
    if (!user) {
        throw new Error('Invalid email or password');
    }

    // Compares the entered password with the stored hash.
    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    // Rejects incorrect passwords.
    if (!isPasswordCorrect) {
        throw new Error('Invalid email or password');
    }

    // Creates a JWT token that expires after one hour.
    const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );

    // Returns the token and user details.
    return {
        token: token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        }
    };
};

// Makes registration and login functions available to controllers.
module.exports = {
    registerUser,
    loginUser
};