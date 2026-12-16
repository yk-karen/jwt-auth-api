const AppError = require('../errors/AppError');

const errorHandler = (err, req, res, next) => {

    // Handle expired JWT tokens
    if (err.name === 'TokenExpiredError') {
        return res.status(401).json({
            success: false,
            message: 'Token has expired',
            error: { code: 'TOKEN_EXPIRED' },
            requestId: req.id
        });
    }

    // Handle invalid JWT tokens
    if (err.name === 'JsonWebTokenError') {
        return res.status(401).json({
            success: false,
            message: 'Invalid token',
            error: { code: 'TOKEN_INVALID' },
            requestId: req.id
        });
    }

    // Handle MongoDB duplicate-key errors
    if (err.code === 11000) {
        return res.status(409).json({
            success: false,
            message: 'Resource already exists',
            error: { code: 'CONFLICT' },
            requestId: req.id
        });
    }

    // Handle Mongoose CastError
    if (err.name === 'CastError') {
        return res.status(400).json({
            success: false,
            message: 'Invalid data format',
            error: { code: 'VALIDATION_ERROR' },
            requestId: req.id
        });
    }

    // Handle custom application errors
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            error: {
                code: err.code,
                ...(err.details && { details: err.details })
            },
            requestId: req.id
        });
    }

    // Handle unknown errors
    console.error({
        requestId: req.id,
        error: err
    });

    return res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: { code: 'INTERNAL_ERROR' },
        requestId: req.id
    });
};

module.exports = errorHandler;