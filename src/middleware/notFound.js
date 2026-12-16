const AppError = require('../errors/AppError');

const notFound = (req, res, next) => {
    const error = new AppError(
        `Route not found: ${req.originalUrl}`,
        404
    );

    error.code = 'ROUTE_NOT_FOUND';

    next(error);
};

module.exports = notFound;