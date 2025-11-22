require('dotenv').config();
const express = require('express');
const cors = require('cors'); // <--- IMPORT THIS
const { sequelize } = require('./models');

const authRoutes = require('./routes/authRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const teamRoutes = require('./routes/teamRoutes');

const app = express();

// MIDDLEWARE
app.use(cors()); // <--- THIS ALLOWS THE FRONTEND TO TALK TO BACKEND
app.use(express.json());

// ROUTES
app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/teams', teamRoutes);

app.get('/', (req, res) => {
  res.send('HRMS Backend is running!');
});

const PORT = 5000;
app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  try {
    await sequelize.authenticate();
    console.log('Database connected successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
});