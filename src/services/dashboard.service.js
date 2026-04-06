// Dashboard service — business logic for analytics


const prisma = require('../config/db');

const getDashboardSummary = async () => {
    // Get total number of transactions and total volume of money
    const summary = await prisma.financialRecord.aggregate({
        _sum: { amount: true },
        _count: { id: true },
    });

    // Group by INCOME and EXPENSE to calculate balance
    const groupedByType = await prisma.financialRecord.groupBy({
        by: ['type'],
        _sum: { amount: true },
    });

    let totalIncome = 0;
    let totalExpense = 0;

    // Loop through the Array Prisma gave us
    for (const group of groupedByType) {
        if (group.type === 'INCOME') {
            totalIncome = group._sum.amount || 0;
        }
        if (group.type === 'EXPENSE') {
            totalExpense = group._sum.amount || 0;
        }
    }

    // 3. Category-wise totals
    const categoryTotals = await prisma.financialRecord.groupBy({
        by: ['category'],
        _sum: { amount: true },
        orderBy: { _sum: { amount: 'desc' } }
    });

    // 4. Recent activity
    const recentActivity = await prisma.financialRecord.findMany({
        take: 5,
        orderBy: { date: 'desc' },
        select: { id: true, amount: true, type: true, category: true, date: true, description: true }
    });

    const balance = totalIncome - totalExpense;
    const totalNoofTransactions = summary._count.id || 0;

    // Calculate balance and totals
    return {
        totalRecords: totalNoofTransactions,
        totalIncome,
        totalExpense,
        balance,
        categoryTotals: categoryTotals.map(c => ({ category: c.category, amount: c._sum.amount })),
        recentActivity
    };
};


module.exports = { getDashboardSummary };