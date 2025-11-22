import { useState } from 'react';
import api from '../api';

function TeamForm({ onAdd }) {
  const [name, setName] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/teams', { name });
      setName('');
      onAdd(res.data);
    } catch (error) {
      alert('Error creating team');
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '20px' }}>
      <h3>Add New Team</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px' }}>
        <input placeholder="Team Name" value={name} onChange={e => setName(e.target.value)} required />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default TeamForm;