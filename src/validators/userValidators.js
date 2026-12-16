const { param } = require('express-validator');

const userIdValidator = [
    param('id')
        .isMongoId()
        .withMessage('Invalid user ID')
];

module.exports = {
    userIdValidator
};