const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');
const authMiddleware = require('../middleware/authMiddleware');

// Protect all routes below this line
router.use(authMiddleware);

router.post('/', employeeController.createEmployee);
router.get('/', employeeController.getEmployees);

module.exports = router;