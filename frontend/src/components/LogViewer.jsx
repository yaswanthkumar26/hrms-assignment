import { useEffect, useState } from 'react';
import api from '../api';

function LogViewer() {
  const [logs, setLogs] = useState([]);
  const [visible, setVisible] = useState(false);

  const fetchLogs = async () => {
    try {
      const res = await api.get('/auth/logs');
      setLogs(res.data);
      setVisible(!visible); // Toggle visibility
    } catch (error) {
      alert('Failed to fetch logs');
    }
  };

  return (
    <div style={{ marginTop: '30px', borderTop: '2px solid #333', paddingTop: '20px' }}>
      <button onClick={fetchLogs} style={{ background: '#333', color: '#fff', padding: '10px' }}>
        {visible ? 'Hide Audit Logs' : 'View Audit Logs'}
      </button>

      {visible && (
        <div style={{ marginTop: '10px', background: '#161515ff', padding: '10px', maxHeight: '300px', overflowY: 'scroll' }}>
          <table border="1" width="100%" cellPadding="5" style={{ borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#1a1919ff' }}>
                <th>Time</th>
                <th>User</th>
                <th>Action</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {logs.map(log => (
                <tr key={log.id}>
                  <td>{new Date(log.createdAt).toLocaleString()}</td>
                  <td>{log.User ? log.User.name : 'Unknown'}</td>
                  <td>{log.action}</td>
                  <td>{JSON.stringify(log.meta)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default LogViewer;