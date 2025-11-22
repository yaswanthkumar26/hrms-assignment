import { useState } from 'react';
import api from '../api';

function EmployeeForm({ onAdd }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // POST request to backend
      const res = await api.post('/employees', { 
        first_name: firstName, 
        last_name: lastName, 
        email 
      });
      
      // Clear inputs
      setFirstName('');
      setLastName('');
      setEmail('');
      
      // Notify Dashboard to refresh list
      onAdd(res.data);
    } catch (error) {
      alert('Error creating employee');
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '20px' }}>
      <h3>Add New Employee</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px' }}>
        <input placeholder="First Name" value={firstName} onChange={e => setFirstName(e.target.value)} required />
        <input placeholder="Last Name" value={lastName} onChange={e => setLastName(e.target.value)} required />
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default EmployeeForm;