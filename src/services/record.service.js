// Record service — business logic for financial records


const prisma = require('../config/db');
const AppError = require('../utils/AppError');


const createRecord = async (userId, body) => {
    const { amount, type, category, description, date } = body;
    const record = await prisma.financialRecord.create({
        data: {
            amount,
            type,
            category,
            description,
            date,
            userId,
        },
    });
    return record;
};

const getAllRecords = async (query = {}) => {
    // Advanced filtering
    const whereClause = {};
    if (query.type) whereClause.type = query.type;
    if (query.category) whereClause.category = query.category;
    if (query.startDate || query.endDate) {
        whereClause.date = {};
        if (query.startDate) whereClause.date.gte = new Date(query.startDate);
        if (query.endDate) whereClause.date.lte = new Date(query.endDate);
    }

    const records = await prisma.financialRecord.findMany({
        where: whereClause,
        orderBy: { date: 'desc' },
    });
    return records;
};


const updateRecord = async (id, data) => {
    return await prisma.financialRecord.update({
        where: { id },
        data
    });
};

const deleteRecord = async (userId, role, recordId) => {
    // Explicit service-level guard as fallback
    if (role !== 'ADMIN') {
        throw new AppError('You do not have permission to perform this action', 403);
    }
    return await prisma.financialRecord.delete({
        where: { id: recordId }
    });
};

module.exports = {
    createRecord,
    getAllRecords,
    updateRecord,
    deleteRecord
};