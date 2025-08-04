const jwt = require('jsonwebtoken');

const authGuard = (req, res, next) => {
    // 1. Check for Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ 
            success: false, 
            message: 'Authorization token missing or malformed',
            solution: 'Include valid Bearer token in Authorization header'
        });
    }

    // 2. Extract token
    const token = authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'No token found after Bearer prefix'
        });
    }

    // 3. Verify token
    try {
        const decoded = jwt.verify(token, process.env.JWT_TOKEN);
        
        // 4. Validate required claims
        if (!decoded.id) {
            return res.status(401).json({
                success: false,
                message: 'Token missing user identifier (id)'
            });
        }

        if (!decoded.role) {
            return res.status(401).json({
                success: false,
                message: 'Token missing role information',
                solution: 'Ensure your login endpoint includes role in JWT payload'
            });
        }

        // 5. Attach user to request
        req.user = {
            id: decoded.id,
            role: decoded.role,
            // Add other claims you need
            ...(decoded.email && { email: decoded.email })
        };

        next();
    } catch (error) {
        // 6. Handle specific verification errors
        let message = 'Invalid token';
        if (error.name === 'TokenExpiredError') {
            message = 'Token expired';
        } else if (error.name === 'JsonWebTokenError') {
            message = 'Malformed token';
        }

        return res.status(401).json({
            success: false,
            message,
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

module.exports = authGuard;