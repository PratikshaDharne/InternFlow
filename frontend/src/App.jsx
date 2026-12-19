import { useState, useEffect, useCallback } from 'react';
import { getApplications } from './api/applications';
import Dashboard from './components/Dashboard';
import ApplicationForm from './components/ApplicationForm';
import Filters from './components/Filters';
import ApplicationList from './components/ApplicationList';
import './App.css';

// App owns the data. Children only display it and call reload() after a change.
function App() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Fetch the latest applications from the backend
  const reload = useCallback(async () => {
    try {
      setApplications(await getApplications());
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Load the data once when the page opens
  useEffect(() => {
    let ignore = false; // avoids updating state if the page was closed meanwhile
    getApplications()
      .then((data) => !ignore && setApplications(data))
      .catch((err) => !ignore && setError(err.message))
      .finally(() => !ignore && setLoading(false));
    return () => {
      ignore = true;
    };
  }, []);

  // Apply the search box and status filter
  const visible = applications.filter((app) => {
    const text = `${app.company} ${app.role}`.toLowerCase();
    return (
      text.includes(search.trim().toLowerCase()) &&
      (statusFilter === 'All' || app.status === statusFilter)
    );
  });

  return (
    <div className="container">
      <header>
        <h1>InternFlow</h1>
        <p className="tagline">Track every internship application in one place</p>
      </header>

      {error && <div className="banner error">{error}</div>}

      <Dashboard applications={applications} />
      <ApplicationForm onAdded={reload} />

      <h2>Your applications</h2>
      <Filters
        search={search}
        onSearch={setSearch}
        status={statusFilter}
        onStatus={setStatusFilter}
      />

      {loading ? (
        <p className="message">Loading applications…</p>
      ) : applications.length === 0 ? (
        <p className="message">No applications yet. Add your first one above.</p>
      ) : visible.length === 0 ? (
        <p className="message">No applications match your search.</p>
      ) : (
        <ApplicationList applications={visible} onChanged={reload} />
      )}
    </div>
  );
}

export default App;
