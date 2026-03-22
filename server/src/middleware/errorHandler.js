/**
 * errorHandler.js - Global Express Error Middleware
 * Catches any unhandled errors passed via next(err) and
 * returns a consistent JSON error response.
 */
const errorHandler = (err, _req, res, _next) => {
    console.error('❌ Unhandled error:', err.message);

    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        success: false,
        message: statusCode === 500 ? 'Internal server error' : err.message,
    });
};

module.exports = errorHandler;
