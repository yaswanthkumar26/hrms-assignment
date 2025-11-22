import { useEffect, useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm'; // <--- IMPORT THIS
import TeamForm from '../components/TeamForm';
import AssignTeam from '../components/AssignTeam'; // <--- IMPORT THIS
import LogViewer from '../components/LogViewer';

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [teams, setTeams] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch both lists in parallel
        const [empRes, teamRes] = await Promise.all([
          api.get('/employees'),
          api.get('/teams')
        ]);
        
        setEmployees(empRes.data);
        setTeams(teamRes.data);
      } catch (err) {
        alert('Failed to fetch data. Please login again.');
        navigate('/'); // Go back to login if token is invalid
      }
    };

    fetchData();
  }, [navigate]);

 return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Company Dashboard</h1>
        <button onClick={() => { localStorage.removeItem('token'); navigate('/'); }}>Logout</button>
      </div>

      {/* FORMS SECTION */}
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        <div style={{ flex: 1 }}>
          <EmployeeForm onAdd={(newEmp) => setEmployees([...employees, newEmp])} />
        </div>
        <div style={{ flex: 1 }}>
          <TeamForm onAdd={(newTeam) => setTeams([...teams, newTeam])} />
        </div>
      </div>

      {/* LISTS SECTION */}
      <div style={{ display: 'flex', gap: '50px', marginTop: '20px' }}>
        {/* Employees List */}
        <div style={{ flex: 1 }}>
          <h2>Employees List</h2>
          <ul>
            {employees.map(emp => (
              <li key={emp.id} style={{ marginBottom: '15px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                <strong>{emp.first_name} {emp.last_name}</strong> ({emp.email})
                
                {/* Pass the employee ID and the full list of teams to the component */}
                <AssignTeam employeeId={emp.id} teams={teams} />
              </li>
            ))}
          </ul>
        </div>

        {/* Teams List */}
        <div style={{ flex: 1 }}>
          <h2>Teams List</h2>
          <ul>
            {teams.map(team => (
              <li key={team.id}>{team.name}</li>
            ))}
          </ul>
        </div>
      </div>
      <LogViewer />
    </div>
  );
}

export default Dashboard;