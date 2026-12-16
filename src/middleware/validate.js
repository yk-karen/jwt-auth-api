const { validationResult } = require('express-validator');
const ValidationError = require('../errors/ValidationError');

const validate = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        const details = errors.array().map(error => ({
            field: error.path,
            location: error.location,
            message: error.msg
        }));

        return next(new ValidationError('Validation failed', details));
    }

    next();
};

module.exports = validate;