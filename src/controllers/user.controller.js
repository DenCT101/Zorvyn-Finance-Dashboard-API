// User controller — handles HTTP req/res for user endpoints
// Delegates business logic to user.service.js
// YOU will implement this.

const { registerUser, loginUser } = require('../services/user.service');
const catchAsync = require('../utils/catchAsync');

const register = catchAsync(async (req, res, next) => {
    const user = await registerUser(req.body);
    res.status(201).json({
        status: 'success',
        data: {
            user,
        },
    });
});

const login = catchAsync(async (req, res, next) => {
    const user = await loginUser(req.body);
    res.status(200).json({
        status: 'success',
        data: {
            user,
        },
    });
});


module.exports = { register, login }