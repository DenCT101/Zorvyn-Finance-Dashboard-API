// Dashboard controller — handles HTTP req/res for analytics endpoints

const catchAsync = require('../utils/catchAsync');
const { getDashboardSummary } = require('../services/dashboard.service');

const getDashboardStats = catchAsync(async (req, res, next) => {
    const stats = await getDashboardSummary();
    res.status(200).json({
        status: 'success',
        data: stats
    });
});

module.exports = { getDashboardStats };