const express = require('express');
const router = express.Router();
const teamController = require('../controllers/teamController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware); // Protect routes

router.post('/', teamController.createTeam);
router.get('/', teamController.getTeams);
// POST /api/teams/:teamId/assign
router.post('/:teamId/assign', teamController.addMember);

module.exports = router;