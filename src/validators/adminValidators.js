
const { param, body } = require('express-validator');

const adminUserIdValidator = [
    param('id')
        .isMongoId()
        .withMessage('Invalid user ID')
];

const updateRoleValidator = [
    body('role')
        .notEmpty()
        .withMessage('Role is required')
        .isIn(['user', 'admin'])
        .withMessage('Role must be user or admin')
];

module.exports = {
    adminUserIdValidator,
    updateRoleValidator
};
