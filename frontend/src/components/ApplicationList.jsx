import { useEffect, useState } from 'react';
import { getApplications, updateApplication, deleteApplication } from '../api/applications';

const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

// Shows all applications with status dropdowns and delete buttons
export default function ApplicationList() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load applications on mount
  useEffect(() => {
    fetchApps();
  }, []);

  const fetchApps = async () => {
    try {
      setLoading(true);
      const data = await getApplications();
      setApplications(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (appId, newStatus) => {
    try {
      await updateApplication(appId, { status: newStatus });
      fetchApps(); // refresh list
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (appId) => {
    if (!window.confirm('Are you sure you want to delete this application?')) return;
    try {
      await deleteApplication(appId);
      fetchApps(); // refresh list
    } catch (err) {
      alert(err.message);
    }
  };

  // Loading state
  if (loading) return <div className="loading">Loading applications…</div>;

  // Error state
  if (error) return <div className="error">Error: {error}</div>;

  // Empty state
  if (applications.length === 0) return <div className="empty">No applications yet.</div>;

  return (
    <ul className="app-list">
      {applications.map((app) => (
        <li key={app._id} className="app-card card">
          <div className="app-info">
            <strong>{app.company}</strong>
            <span className="role">{app.role}</span>
            {app.deadline && <span className="deadline">Deadline: {new Date(app.deadline).toLocaleDateString()}</span>}
            {app.notes && <span className="notes">{app.notes}</span>}
          </div>
          <div className="app-actions">
            <select
              value={app.status}
              onChange={e => handleStatusChange(app._id, e.target.value)}
            >
              {STATUSES.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <button type="button" onClick={() => handleDelete(app._id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}