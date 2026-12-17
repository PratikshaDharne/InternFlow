import { useState } from 'react';
import { createApplication } from '../api/applications';

// Form to add a new internship application
export default function ApplicationForm({ onAdded }) {
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [deadline, setDeadline] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const appData = { company, role, deadline, notes };
      const saved = await createApplication(appData);
      onAdded(saved);               // tell parent to refresh the list
      setCompany(''); setRole(''); setDeadline(''); setNotes(''); // clear form
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card app-form">
      <h3>Add Application</h3>
      <div className="form-row">
        <label>Company</label>
        <input type="text" required placeholder="e.g. Acme Corp"
          value={company} onChange={e => setCompany(e.target.value)} />
      </div>
      <div className="form-row">
        <label>Role</label>
        <input type="text" required placeholder="e.g. Software Engineer Intern"
          value={role} onChange={e => setRole(e.target.value)} />
      </div>
      <div className="form-row">
        <label>Deadline</label>
        <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} />
      </div>
      <div className="form-row">
        <label>Notes</label>
        <textarea rows={3} value={notes} onChange={e => setNotes(e.target.value)} />
      </div>
      <button type="submit">Save</button>
    </form>
  );
}