
const mongoose = require('mongoose');

const loginActivitySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    email: {
        type: String,
        required: true
    },
    success: {
        type: Boolean,
        required: true
    },
    userAgent: {
        type: String,
        default: ''
    },
    ipAddress: {
        type: String,
        default: ''
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const LoginActivity = mongoose.model(
    'LoginActivity',
    loginActivitySchema
);

module.exports = LoginActivity;
