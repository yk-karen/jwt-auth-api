
const User = require('../models/userModel');
const NotFoundError = require('../errors/NotFoundError');
const ValidationError = require('../errors/ValidationError');
const ForbiddenError = require('../errors/ForbiddenError');

const { getAccountSummary } = require('../services/userService');
const { performance } = require('perf_hooks');

// Get the logged-in user's profile
const getProfile = async (req, res) => {
    const user = await User.findById(req.user.id)
        .select('name email role lastLoginAt');

    if (!user) {
        throw new NotFoundError('User not found');
    }

    return res.status(200).json({
        success: true,
        message: 'Profile fetched successfully',
        data: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            lastLoginAt: user.lastLoginAt
        }
    });
};

// Get account summary with parallel or sequential execution
const getSummary = async (req, res) => {
    const mode = req.query.mode || 'parallel';

    if (!['parallel', 'sequential'].includes(mode)) {
        throw new ValidationError('Validation failed', [
            {
                field: 'mode',
                location: 'query',
                message: 'mode must be parallel or sequential'
            }
        ]);
    }

    const startTime = performance.now();

    const summary = await getAccountSummary(req.user.id, mode);

    const timingMs = Number(
        (performance.now() - startTime).toFixed(2)
    );

    return res.status(200).json({
        success: true,
        message: 'Summary fetched successfully',
        data: {
            ...summary,
            timingMs
        }
    });
};

// Get a user by ID
const getUserById = async (req, res) => {
    const requestedUserId = req.params.id;

    // Allow access only to the account owner or an admin
    if (
        req.user.id !== requestedUserId &&
        req.user.role !== 'admin'
    ) {
        throw new ForbiddenError(
            'You do not have permission to view this user'
        );
    }

    const user = await User.findById(requestedUserId)
        .select('name email role lastLoginAt');

    if (!user) {
        throw new NotFoundError('User not found');
    }

    return res.status(200).json({
        success: true,
        message: 'User details fetched successfully',
        data: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            lastLoginAt: user.lastLoginAt
        }
    });
};

module.exports = {
    getProfile,
    getSummary,
    getUserById
};
