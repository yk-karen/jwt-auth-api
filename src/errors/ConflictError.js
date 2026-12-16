const AppError = require('./AppError');

class ConflictError extends AppError {
    constructor(message = 'Resource already exists') {
        super(message, 409);
        this.code = 'CONFLICT';
    }
}

module.exports = ConflictError;