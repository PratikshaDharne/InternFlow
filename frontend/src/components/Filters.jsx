import { STATUSES } from '../utils/applications';

// Search box + status dropdown. The values live in App; this only displays them.
export default function Filters({ search, onSearch, status, onStatus }) {
  return (
    <div className="filters">
      <input
        type="search"
        placeholder="Search by company or role"
        aria-label="Search applications"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
      <select aria-label="Filter by status" value={status} onChange={(e) => onStatus(e.target.value)}>
        <option value="All">All statuses</option>
        {STATUSES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
    </div>
  );
}
