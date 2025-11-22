````markdown
# HRMS - Human Resource Management System

A Full-Stack MERN (MySQL, Express, React, Node) application to manage Employees and Teams with role-based organization isolation and audit logging.

## Features
- **Authentication:** Secure Login/Register with JWT.
- **Organization Isolation:** Users belong to organizations; data is strictly scoped to the user's organization.
- **Many-to-Many Relationship:** Employees can be assigned to multiple teams.
- **Audit Trail:** Logs all critical actions (Creation, Assignment) and allows viewing them via UI.

## Tech Stack
- **Backend:** Node.js, Express, Sequelize (ORM), MySQL.
- **Frontend:** React (Vite), Axios, React Router.
- **Database:** MySQL (Local XAMPP instance).

## Setup Instructions

### 1. Database Setup
1. Make sure MySQL is running (e.g., via XAMPP).
2. Create the database (run inside `backend` folder):
   ```bash
   npx sequelize-cli db:create
   npx sequelize-cli db:migrate
````

### 2\. Backend Setup

1.  Navigate to the backend folder:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `backend` folder with the following content:
    ```env
    JWT_SECRET=super_secret_key_12345
    PORT=5000
    ```
4.  Start the server:
    ```bash
    npm run dev
    ```
    *Server runs on http://localhost:5000*

### 3\. Frontend Setup

1.  Open a new terminal and navigate to frontend:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the React app:
    ```bash
    npm run dev
    ```
    *App runs on http://localhost:5173*

## API Endpoints

  - `POST /api/auth/register` - Create Organization & Admin
  - `POST /api/auth/login` - Get JWT Token
  - `POST /api/employees` - Create Employee
  - `POST /api/teams` - Create Team
  - `POST /api/teams/:id/assign` - Assign Employee to Team
  - `GET /api/auth/logs` - View Audit History

