
const {
    getAllUsers,
    updateUserRole
} = require('../services/userService');

const NotFoundError = require('../errors/NotFoundError');
const ValidationError = require('../errors/ValidationError');
const ForbiddenError = require('../errors/ForbiddenError');

// List users with pagination, filtering and search
const listUsers = async (req, res) => {
    const page = req.query.page === undefined
        ? 1
        : Number(req.query.page);

    const limit = req.query.limit === undefined
        ? 10
        : Number(req.query.limit);

    const { role, search } = req.query;

    if (!Number.isInteger(page) || page < 1) {
        throw new ValidationError('Validation failed', [
            {
                field: 'page',
                location: 'query',
                message: 'Page must be a positive integer'
            }
        ]);
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 50) {
        throw new ValidationError('Validation failed', [
            {
                field: 'limit',
                location: 'query',
                message: 'Limit must be between 1 and 50'
            }
        ]);
    }

    if (role && !['user', 'admin'].includes(role)) {
        throw new ValidationError('Validation failed', [
            {
                field: 'role',
                location: 'query',
                message: 'Role must be user or admin'
            }
        ]);
    }

    const result = await getAllUsers({
        page,
        limit,
        role,
        search
    });

    return res.status(200).json({
        success: true,
        message: 'Users fetched successfully',
        data: result
    });
};

// Update a user's role
const changeUserRole = async (req, res) => {
    const { id } = req.params;
    const { role } = req.body;

    if (!['user', 'admin'].includes(role)) {
        throw new ValidationError('Validation failed', [
            {
                field: 'role',
                location: 'body',
                message: 'Role must be user or admin'
            }
        ]);
    }

    if (id === req.user.id) {
        throw new ForbiddenError(
            'You cannot change your own role'
        );
    }

    const updatedUser = await updateUserRole(id, role);

    if (!updatedUser) {
        throw new NotFoundError('User not found');
    }

    return res.status(200).json({
        success: true,
        message: 'User role updated successfully',
        data: updatedUser
    });
};

module.exports = {
    listUsers,
    changeUserRole
};
