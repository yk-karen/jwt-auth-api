const ForbiddenError = require('../errors/ForbiddenError');

const authorize = (...allowedRoles) => {
    return (req, res, next) => {
        if (!allowedRoles.includes(req.user.role)) {
            throw new ForbiddenError(
                'You do not have permission to perform this action'
            );
        }

        next();
    };
};

module.exports = authorize;