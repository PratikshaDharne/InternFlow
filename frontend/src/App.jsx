import { useState } from 'react';
import ApplicationForm from './components/ApplicationForm';
import ApplicationList from './components/ApplicationList';
import './App.css';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  // Called when a new application is added — bump key to force ApplicationList remount & refetch
  const handleAdded = () => {
    setRefreshKey(k => k + 1);
  };

  return (
    <div className="container">
      <h1>InternFlow</h1>
      <ApplicationForm onAdded={handleAdded} />
      <ApplicationList key={refreshKey} />
    </div>
  );
}

export default App;