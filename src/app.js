
// Imports Express to create our backend application.
const express = require('express');

// Imports the authentication routes for registration and login.
const authRoutes = require('./routes/authRoutes');

// Imports the user routes for accessing the protected profile.
const userRoutes = require('./routes/userRoutes');

// Creates the Express application.
const app = express();

// Allows Express to read JSON data sent in request bodies.
app.use(express.json());

// Registers authentication routes under the /api/auth URL.
app.use('/api/auth', authRoutes);

// Registers user routes under the /api/users URL.
app.use('/api/users', userRoutes);

// Exports the application so server.js can start it.
module.exports = app;
