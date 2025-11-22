
const { Team, Employee } = require('../models'); // Import Employee too

// 1. Create Team
exports.createTeam = async (req, res) => {
  try {
    const { name } = req.body;
    const newTeam = await Team.create({
      name,
      organisation_id: req.user.orgId // Link to your company
    });
    res.status(201).json(newTeam);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Get All Teams
exports.getTeams = async (req, res) => {
  try {
    const teams = await Team.findAll({
      where: { organisation_id: req.user.orgId }
    });
    res.json(teams);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 3. Assign Employee to Team
exports.addMember = async (req, res) => {
  try {
    const { teamId } = req.params;
    const { employeeId } = req.body;

    // A. Find the Team (and ensure it belongs to your Org)
    const team = await Team.findOne({ 
      where: { id: teamId, organisation_id: req.user.orgId } 
    });

    if (!team) return res.status(404).json({ error: 'Team not found' });

    // B. Find the Employee (ensure they belong to your Org)
    const employee = await Employee.findOne({ 
      where: { id: employeeId, organisation_id: req.user.orgId } 
    });

    if (!employee) return res.status(404).json({ error: 'Employee not found' });

    // C. The Magic Line: Create the link
    await team.addEmployee(employee);

    res.json({ message: 'Employee assigned to team successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};