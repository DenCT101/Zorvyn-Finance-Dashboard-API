

const catchAsync = require('../utils/catchAsync');
const adminService = require('../services/admin.service');

const getAllUsers = catchAsync(async (req, res, next) => {
    const users = await adminService.getAllUsers();
    res.status(200).json({
        status: 'success',
        data: users
    });
});

const deleteUser = catchAsync(async (req, res, next) => {
    const userId = req.params.id;
    const users = await adminService.deleteUser(userId);
    res.status(200).json({
        status: 'success',
        data: users
    });
});

const updateUserStatus = catchAsync(async (req, res, next) => {
    const { isActive } = req.body;
    const user = await adminService.updateUserStatus(req.params.id, isActive);
    res.status(200).json({ status: 'success', data: { user } });
});

const updateUserRole = catchAsync(async (req, res, next) => {
    const { role } = req.body;
    const user = await adminService.updateUserRole(req.params.id, role);
    res.status(200).json({ status: 'success', data: { user } });
});

module.exports = { getAllUsers, deleteUser, updateUserStatus, updateUserRole };
