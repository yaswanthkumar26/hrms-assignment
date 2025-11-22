const { Log } = require('../models');

const logAction = async (userId, orgId, action, meta = {}) => {
  try {
    await Log.create({
      user_id: userId,
      organisation_id: orgId,
      action: action,
      meta: meta // Stores details like { employeeId: 5, name: "Alice" }
    });
    console.log(`[LOG] Action recorded: ${action}`);
  } catch (error) {
    console.error('Logging failed:', error.message);
    // We don't throw the error because logging failure shouldn't stop the main app
  }
};

module.exports = logAction;