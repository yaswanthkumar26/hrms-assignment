import { useState } from 'react';
import api from '../api';

function AssignTeam({ employeeId, teams }) {
  const [selectedTeamId, setSelectedTeamId] = useState('');

  const handleAssign = async () => {
    if (!selectedTeamId) return alert('Please select a team');

    try {
      // Backend Route: POST /api/teams/:teamId/assign
      // Body: { employeeId: ... }
      await api.post(`/teams/${selectedTeamId}/assign`, { employeeId });
      alert('Employee assigned successfully!');
      setSelectedTeamId(''); // Reset dropdown
    } catch (error) {
      alert('Failed to assign. Employee might already be in this team.');
    }
  };

  return (
    <div style={{ marginTop: '5px' }}>
      <select 
        value={selectedTeamId} 
        onChange={(e) => setSelectedTeamId(e.target.value)}
        style={{ marginRight: '5px', padding: '5px' }}
      >
        <option value="">Select Team...</option>
        {teams.map(team => (
          <option key={team.id} value={team.id}>{team.name}</option>
        ))}
      </select>
      <button onClick={handleAssign} style={{ padding: '5px 10px' }}>Assign</button>
    </div>
  );
}

export default AssignTeam;