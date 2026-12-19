import { STATUSES, getDeadlineState } from '../utils/applications';

// Summary cards: total, one count per status, and deadline warnings
export default function Dashboard({ applications }) {
  const countFor = (status) => applications.filter((a) => a.status === status).length;
  const overdue = applications.filter((a) => getDeadlineState(a) === 'overdue').length;
  const soon = applications.filter((a) => getDeadlineState(a) === 'soon').length;

  return (
    <section className="dashboard" aria-label="Summary">
      <div className="stat total">
        <span className="stat-number">{applications.length}</span>
        <span className="stat-label">Total</span>
      </div>
      {STATUSES.map((status) => (
        <div key={status} className={`stat status-${status.toLowerCase()}`}>
          <span className="stat-number">{countFor(status)}</span>
          <span className="stat-label">{status}</span>
        </div>
      ))}
      <div className="stat overdue">
        <span className="stat-number">{overdue}</span>
        <span className="stat-label">Overdue</span>
      </div>
      <div className="stat soon">
        <span className="stat-number">{soon}</span>
        <span className="stat-label">Due in 7 days</span>
      </div>
    </section>
  );
}
