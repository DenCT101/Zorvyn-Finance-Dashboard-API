// Authentication middleware — verify JWT tokens
const jwt = require('jsonwebtoken');
const { promisify } = require('util');
const prisma = require('../config/db');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

// Wrap it so async errors fall into the global error handler
const protect = catchAsync(async (req, res, next) => {
    // Extract Token
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }
    if (!token) {
        throw new AppError('No token, access denied', 401);
    }

    // Verify Token
    const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);

    // Find User in DB
    const user = await prisma.user.findUnique({ where: { id: decoded.id } });
    if (!user) {
        throw new AppError('Unauthorized', 401);
    }

    // Check Active Status
    if (!user.isActive) {
        throw new AppError('Unauthorized', 401);
    }

    // Grant Access
    req.user = user;
    next()
});

module.exports = { protect };
