const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User, Organisation, sequelize, Log  } = require('../models');
// REGISTER: Create Org + Admin User
exports.register = async (req, res) => {
  const { orgName, adminName, email, password } = req.body;
  
  // Start a transaction (so if one fails, both fail)
  const t = await sequelize.transaction();

  try {
    // 1. Create the Organisation
    const newOrg = await Organisation.create({ name: orgName }, { transaction: t });

    // 2. Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Create the User linked to that Org
    const newUser = await User.create({
      name: adminName,
      email,
      password_hash: hashedPassword,
      organisation_id: newOrg.id,
      role: 'admin' // First user is always admin
    }, { transaction: t });

    // Commit the transaction
    await t.commit();

    res.status(201).json({ message: 'Organisation registered successfully!', orgId: newOrg.id });
  } catch (error) {
    await t.rollback(); // Undo if error
    res.status(500).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Find user by email
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // 2. Check password
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // 3. Generate Token (Contains UserID and OrgID)
    const token = jwt.sign(
      { userId: user.id, orgId: user.organisation_id }, 
      process.env.JWT_SECRET, 
      { expiresIn: '8h' }
    );

    res.json({ message: 'Login successful', token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET /api/auth/logs
exports.getLogs = async (req, res) => {
  try {
    const logs = await Log.findAll({
      where: { organisation_id: req.user.orgId },
      include: [{ model: User, attributes: ['name', 'email'] }], // Show who did it
      order: [['createdAt', 'DESC']] // Newest first
    });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};