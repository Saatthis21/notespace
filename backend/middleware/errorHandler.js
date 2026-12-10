// Handle unknown API routes
export function notFound(req, res) {
    res.status(404).json({
        success: false,
        message: 'API endpoint not found'
    });
}

// Handle application errors
export function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    // Handle invalid JSON
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            success: false,
            message: 'Invalid JSON request'
        });
    }

    // Handle oversized requests
    if (err.type === 'entity.too.large') {
        return res.status(413).json({
            success: false,
            message: 'Request body is too large'
        });
    }

    // Log unexpected errors without exposing sensitive details
    console.error('Application error:', err.code || err.name);

    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
}