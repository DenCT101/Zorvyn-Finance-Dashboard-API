// User routes — mount on /api/users
// YOU will implement this.
const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller.js');
const { validate } = require('../middlewares/validate.middleware.js');
const { registerSchema, loginSchema } = require('../validators/user.validator.js');


router.post('/register', validate(registerSchema), userController.register);
router.post('/login', validate(loginSchema), userController.login);

module.exports = router;
