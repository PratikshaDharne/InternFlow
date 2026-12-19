// API layer: the only file that talks to the Express backend

const BASE_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/applications`;

// Shared helper: sends the request and turns failures into readable errors
async function request(url, options) {
  let res;
  try {
    res = await fetch(url, options);
  } catch {
    throw new Error('Cannot reach the server. Is the backend running?');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}

const jsonOptions = (method, body) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

export const getApplications = () => request(BASE_URL);
export const createApplication = (data) => request(BASE_URL, jsonOptions('POST', data));
export const updateApplication = (id, data) => request(`${BASE_URL}/${id}`, jsonOptions('PUT', data));
export const deleteApplication = (id) => request(`${BASE_URL}/${id}`, { method: 'DELETE' });
