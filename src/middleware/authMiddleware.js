
// Imports the jsonwebtoken package.
// We need it to verify JWT tokens sent by users.
const jwt = require('jsonwebtoken');

// Middleware function that checks whether a request has a valid JWT.
const authenticateToken = (req, res, next) => {

    // Reads the Authorization header from the incoming request.
    const authHeader = req.headers.authorization;

    // Checks whether the Authorization header exists
    // and follows the Bearer token format.
    if (!authHeader || !authHeader.startsWith('Bearer ')) {

        // Rejects the request if the token is missing or incorrectly formatted.
        return res.status(401).json({
            success: false,
            message: 'Authentication token required'
        });
    }

    // Extracts the actual JWT from the Authorization header.
    // split(' ') separates "Bearer" and the token into two parts.
    const token = authHeader.split(' ')[1];

    try {

        // Verifies the token using the secret key stored in .env.
        // This also checks whether the token has expired.
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attaches the authenticated user's ID to the request.
        // Our login service created the token with an "id" field.
        req.user = {
            id: decoded.id
        };

        // Allows Express to continue to the next middleware or controller.
        next();

    } catch (error) {

        // Rejects requests containing invalid, tampered or expired tokens.
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token'
        });
    }
};

// Exports the middleware so protected routes can use it.
module.exports = authenticateToken;
