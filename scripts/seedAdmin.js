
require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const connectDB = require('../src/config/database');
const User = require('../src/models/userModel');

const adminEmail = process.env.ADMIN_EMAIL;
const adminPassword = process.env.ADMIN_PASSWORD;

const seedAdmin = async () => {
    try {
        // Check whether admin credentials are available.
        if (!adminEmail || !adminPassword) {
            throw new Error(
                'ADMIN_EMAIL and ADMIN_PASSWORD must be defined in .env'
            );
        }

        // Connect to MongoDB.
        await connectDB();

        console.log('Checking for existing admin account...');

        // Check whether an account with this email already exists.
        const existingAdmin = await User.findOne({
            email: adminEmail
        });

        if (existingAdmin) {
            console.log('An account with this email already exists.');
            return;
        }

        // Hash the admin password.
        const hashedPassword = await bcrypt.hash(adminPassword, 10);

        // Create the admin user.
        const admin = new User({
            name: 'Admin',
            email: adminEmail,
            password: hashedPassword,
            role: 'admin'
        });

        // Save the admin in MongoDB.
        await admin.save();

        console.log('Admin account created successfully.');

    } catch (error) {
        console.error('Admin seeding failed:', error.message);
        process.exitCode = 1;

    } finally {
        // Close the MongoDB connection.
        if (mongoose.connection.readyState !== 0) {
            await mongoose.connection.close();
        }
    }
};

// Execute the seed function.
seedAdmin();
