const isAdmin = (req, res, next) => {
    // 1. Check if user exists on request (authGuard should have added it)
    if (!req.user) {
        return res.status(500).json({
            success: false,
            message: 'Authentication middleware missing',
            solution: 'Ensure authGuard runs before isAdmin middleware'
        });
    }

    // 2. Verify admin role
    if (req.user.role === 'admin') {
        return next();
    }

    // 3. Handle non-admin users
    return res.status(403).json({
        success: false,
        message: 'Administrator privileges required',
        requiredRole: 'admin',
        currentRole: req.user.role || 'none',
        solution: 'Contact system administrator for access'
    });
};

module.exports = isAdmin;