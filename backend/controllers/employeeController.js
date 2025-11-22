const { Employee } = require('../models');
const logAction = require('../utils/logger');
// 1. Create a new Employee
exports.createEmployee = async (req, res) => {
  try {
    const { first_name, last_name, email } = req.body;
    
    const newEmployee = await Employee.create({
      first_name,
      last_name,
      email,
      organisation_id: req.user.orgId
    });

    // --- NEW LOGGING CODE ---
    await logAction(
      req.user.userId,      // Who
      req.user.orgId,       // Which Org
      'create_employee',    // Action Name
      { employeeId: newEmployee.id, name: first_name } // Details
    );
    // ------------------------

    res.status(201).json(newEmployee);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Get All Employees (Only for my Org)
exports.getEmployees = async (req, res) => {
  try {
    const employees = await Employee.findAll({
      where: { organisation_id: req.user.orgId } 
    });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};