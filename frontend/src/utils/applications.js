export const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

// Applications still in progress (a deadline only matters for these)
const OPEN_STATUSES = ['Applied', 'Assessment', 'Interview'];

// Today as YYYY-MM-DD in the user's local time
const todayString = () => {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
};

// Whole days from today until the deadline (negative = already passed)
const daysUntil = (deadline) => {
  const target = Date.parse(deadline.slice(0, 10));
  const today = Date.parse(todayString());
  return Math.round((target - today) / 86400000);
};

// 'overdue', 'soon' (within 7 days) or null
export function getDeadlineState(app) {
  if (!app.deadline || !OPEN_STATUSES.includes(app.status)) return null;
  const days = daysUntil(app.deadline);
  if (days < 0) return 'overdue';
  if (days <= 7) return 'soon';
  return null;
}

// e.g. "20 Dec 2026". Uses UTC so the date never shifts by timezone.
export function formatDate(deadline) {
  return new Date(deadline).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  });
}
