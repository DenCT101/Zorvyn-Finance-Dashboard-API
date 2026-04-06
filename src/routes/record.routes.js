const express = require('express');
const router = express.Router();
const recordController = require('../controllers/record.controller');
const { protect } = require('../middlewares/auth.middleware');
const { rbac } = require('../middlewares/rbac.middleware');
const { validate } = require('../middlewares/validate.middleware');
const { createRecordSchema, updateRecordSchema } = require('../validators/record.validator');

router.post('/', protect, rbac('ADMIN'), validate(createRecordSchema), recordController.createRecord);
router.get('/', protect, rbac('ADMIN', 'ANALYST'), recordController.getAllRecords);
router.patch('/:id', protect, rbac('ADMIN'), validate(updateRecordSchema), recordController.updateRecord);
router.delete('/:id', protect, rbac('ADMIN'), recordController.deleteRecord);

module.exports = router;
