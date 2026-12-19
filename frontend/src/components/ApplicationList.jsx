import { useState } from 'react';
import { updateApplication, deleteApplication } from '../api/applications';
import { STATUSES, getDeadlineState, formatDate } from '../utils/applications';

// Shows applications with a status dropdown and a delete button
export default function ApplicationList({ applications, onChanged }) {
  const [error, setError] = useState('');

  // Run an API call, then reload the list. Show the error if it fails.
  const run = async (action) => {
    try {
      setError('');
      await action();
      onChanged();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleStatusChange = (id, status) => run(() => updateApplication(id, { status }));

  const handleDelete = (app) => {
    if (!window.confirm(`Delete your application to ${app.company}?`)) return;
    run(() => deleteApplication(app._id));
  };

  return (
    <>
      {error && <div className="banner error">{error}</div>}
      <ul className="app-list">
        {applications.map((app) => {
          const state = getDeadlineState(app);
          return (
            <li key={app._id} className="card app-card">
              <div className="app-info">
                <strong>{app.company}</strong>
                <span className="role">{app.role}</span>
                {app.deadline && (
                  <span className={`deadline ${state || ''}`}>
                    Deadline: {formatDate(app.deadline)}
                    {state === 'overdue' && ' · Overdue'}
                    {state === 'soon' && ' · Due soon'}
                  </span>
                )}
                {app.notes && <span className="notes">{app.notes}</span>}
              </div>
              <div className="app-actions">
                <select
                  className={`status-select status-${app.status.toLowerCase()}`}
                  aria-label={`Status for ${app.company}`}
                  value={app.status}
                  onChange={(e) => handleStatusChange(app._id, e.target.value)}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <button type="button" className="danger" onClick={() => handleDelete(app)}>
                  Delete
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
