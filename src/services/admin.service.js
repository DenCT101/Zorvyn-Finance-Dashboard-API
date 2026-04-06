
const prisma = require('../config/db');

const getAllUsers = async () => {
    return await prisma.user.findMany({
        select: { id: true, name: true, email: true, role: true, isActive: true, createdAt: true }
    });
}

const deleteUser = async (userId) => {
    return await prisma.user.delete({
        where: { id: userId }
    });
}

const updateUserStatus = async (userId, isActive) => {
    return await prisma.user.update({
        where: { id: userId },
        data: { isActive },
        select: { id: true, email: true, isActive: true }
    });
}

const updateUserRole = async (userId, role) => {
    return await prisma.user.update({
        where: { id: userId },
        data: { role },
        select: { id: true, email: true, role: true }
    });
}

module.exports = { getAllUsers, deleteUser, updateUserStatus, updateUserRole };