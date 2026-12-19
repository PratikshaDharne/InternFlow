import { useState } from 'react';
import { createApplication } from '../api/applications';

// Form to add a new internship application
export default function ApplicationForm({ onAdded }) {
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [deadline, setDeadline] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); // stop the browser from reloading the page
    setError('');
    setSaving(true);
    try {
      await createApplication({ company, role, deadline, notes });
      setCompany(''); setRole(''); setDeadline(''); setNotes(''); // clear the form
      onAdded(); // ask App to reload the list
    } catch (err) {
      setError(err.message); // e.g. "Role is required" from the backend
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card form">
      <h2>Add application</h2>
      {error && <div className="banner error">{error}</div>}

      <div className="form-grid">
        <label>
          Company
          <input
            required
            maxLength={100}
            placeholder="e.g. Frigga Cloud"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </label>
        <label>
          Role
          <input
            required
            maxLength={100}
            placeholder="e.g. Software Developer Intern"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
        </label>
        <label>
          Deadline (optional)
          <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
        </label>
        <label>
          Notes (optional)
          <input
            maxLength={500}
            placeholder="e.g. Assessment link sent by email"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </label>
      </div>

      <button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Add application'}</button>
    </form>
  );
}
