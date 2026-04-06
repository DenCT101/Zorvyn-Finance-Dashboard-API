const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/auth.middleware');
const { rbac } = require('../middlewares/rbac.middleware');
const adminController = require('../controllers/admin.controller');

router.use(protect);
router.use(rbac('ADMIN'));

router.get('/', adminController.getAllUsers);
router.delete('/:id', adminController.deleteUser);
router.patch('/:id/status', adminController.updateUserStatus);
router.patch('/:id/role', adminController.updateUserRole);

module.exports = router;