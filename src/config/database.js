
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Connects to MongoDB Atlas and explicitly selects jwt_auth.
        // dbName overrides the database name in the connection string.
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: 'jwt_auth'
        });

        console.log('MongoDB connected successfully');

    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        throw error;
    }
};

module.exports = connectDB;
