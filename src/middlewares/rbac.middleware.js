// Role-Based Access Control middleware — check user permissions

const AppError = require('../utils/AppError');

// Pass multiple roles as arguments (e.g., rbac('ADMIN', 'ANALYST'))
const rbac = (...roles) => {
    return (req, res, next) => {
        // Check if user role matches allowed roles
        if (!roles.includes(req.user.role)) {
            return next(new AppError('You do not have permission to perform this action', 403));
        }

        next();
    }
}

module.exports = { rbac };
