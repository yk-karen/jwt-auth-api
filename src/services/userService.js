
const User = require('../models/userModel');
const LoginActivity = require('../models/loginActivityModel');

const getAccountSummary = async (userId, mode) => {
    let profile;
    let successfulLogins;
    let recentActivity;

    if (mode === 'parallel') {
        [profile, successfulLogins, recentActivity] = await Promise.all([
            User.findById(userId).select('name email role lastLoginAt'),
            LoginActivity.countDocuments({
                userId,
                success: true
            }),
            LoginActivity.find({ userId })
                .sort({ createdAt: -1 })
                .limit(5)
                .select('success userAgent ipAddress createdAt')
        ]);
    } else {
        profile = await User.findById(userId)
            .select('name email role lastLoginAt');

        successfulLogins = await LoginActivity.countDocuments({
            userId,
            success: true
        });

        recentActivity = await LoginActivity.find({ userId })
            .sort({ createdAt: -1 })
            .limit(5)
            .select('success userAgent ipAddress createdAt');
    }

    return {
        profile: profile ? {
            id: profile._id,
            name: profile.name,
            email: profile.email,
            role: profile.role,
            lastLoginAt: profile.lastLoginAt
        } : null,
        successfulLogins,
        recentActivity,
        mode
    };
};

// Get all users with pagination, filtering and search
const getAllUsers = async ({ page, limit, role, search }) => {
    const filter = {};

    if (role) {
        filter.role = role;
    }

    if (search) {
        const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

        filter.$or = [
            { name: { $regex: escapedSearch, $options: 'i' } },
            { email: { $regex: escapedSearch, $options: 'i' } }
        ];
    }

    const skip = (page - 1) * limit;

    const [users, totalUsers] = await Promise.all([
        User.find(filter)
            .select('name email role lastLoginAt createdAt')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),

        User.countDocuments(filter)
    ]);

    return {
        users,
        pagination: {
            currentPage: page,
            totalPages: Math.ceil(totalUsers / limit),
            totalUsers,
            limit
        }
    };
};

// Update a user's role
const updateUserRole = async (userId, role) => {
    return await User.findByIdAndUpdate(
        userId,
        { role },
        {
            new: true,
            runValidators: true
        }
    ).select('name email role');
};

module.exports = {
    getAccountSummary,
    getAllUsers,
    updateUserRole
};
