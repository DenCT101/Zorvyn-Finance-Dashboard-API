// Record controller — handles HTTP req/res for financial record endpoints

const catchAsync = require('../utils/catchAsync');
const recordService = require('../services/record.service');

const createRecord = catchAsync(async (req, res, next) => {
    const record = await recordService.createRecord(req.user.id, req.body);
    res.status(201).json({ status: 'success', data: { record }, message: 'Record created successfully' });
});

const getAllRecords = catchAsync(async (req, res, next) => {
    const records = await recordService.getAllRecords(req.query);
    res.status(200).json({ status: 'success', data: { records }, message: 'Records fetched successfully' });
});

const deleteRecord = catchAsync(async (req, res, next) => {
    const record = await recordService.deleteRecord(req.user.id, req.user.role, req.params.id);
    res.status(200).json({ status: 'success', data: { record }, message: 'Record deleted successfully' });
});

const updateRecord = catchAsync(async (req, res, next) => {
    const record = await recordService.updateRecord(req.params.id, req.body);
    res.status(200).json({ status: 'success', data: { record }, message: 'Record updated successfully' });
});

module.exports = {
    createRecord,
    getAllRecords,
    deleteRecord,
    updateRecord
};
