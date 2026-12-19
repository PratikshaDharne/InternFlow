// API tests using Node's built-in test runner and supertest.
// The database is replaced with a tiny in-memory fake, so these run without MongoDB.
// Mongoose validation still runs for real, so the validation rules are genuinely tested.
const { test, beforeEach } = require('node:test');
const assert = require('node:assert');
const mongoose = require('mongoose');
const request = require('supertest');

const app = require('../app');
const Application = require('../models/Application');

let store; // fake "database": a list of saved documents

beforeEach(() => {
  store = [];

  Application.find = () => ({ sort: async () => [...store].reverse() });

  Application.create = async (data) => {
    const doc = new Application(data);
    await doc.validate(); // real Mongoose validation
    store.push(doc);
    return doc;
  };

  Application.findByIdAndUpdate = async (id, data) => {
    const doc = store.find((d) => String(d._id) === String(id));
    if (!doc) return null;
    doc.set(data);
    await doc.validate(); // same checks as runValidators: true
    return doc;
  };

  Application.findByIdAndDelete = async (id) => {
    const index = store.findIndex((d) => String(d._id) === String(id));
    if (index === -1) return null;
    return store.splice(index, 1)[0];
  };
});

const validApp = { company: 'Frigga Cloud', role: 'Software Developer Intern' };

test('GET / says the API is running', async () => {
  const res = await request(app).get('/');
  assert.strictEqual(res.status, 200);
  assert.match(res.text, /InternFlow API is running/);
});

test('POST creates an application with default status Applied', async () => {
  const res = await request(app).post('/api/applications').send(validApp);
  assert.strictEqual(res.status, 201);
  assert.strictEqual(res.body.company, 'Frigga Cloud');
  assert.strictEqual(res.body.status, 'Applied');
});

test('POST trims spaces and ignores unknown fields', async () => {
  const res = await request(app)
    .post('/api/applications')
    .send({ company: '  Google  ', role: 'Intern', isAdmin: true });
  assert.strictEqual(res.status, 201);
  assert.strictEqual(res.body.company, 'Google');
  assert.strictEqual(res.body.isAdmin, undefined);
});

test('POST without a role returns 400', async () => {
  const res = await request(app).post('/api/applications').send({ company: 'Google' });
  assert.strictEqual(res.status, 400);
  assert.match(res.body.message, /Role is required/);
});

test('POST with an invalid status returns 400', async () => {
  const res = await request(app).post('/api/applications').send({ ...validApp, status: 'abc' });
  assert.strictEqual(res.status, 400);
  assert.match(res.body.message, /not a valid status/);
});

test('POST with broken JSON returns 400', async () => {
  const res = await request(app)
    .post('/api/applications')
    .set('Content-Type', 'application/json')
    .send('{"company": ');
  assert.strictEqual(res.status, 400);
  assert.match(res.body.message, /Invalid JSON/);
});

test('GET returns all applications, newest first', async () => {
  await request(app).post('/api/applications').send({ company: 'First', role: 'Intern' });
  await request(app).post('/api/applications').send({ company: 'Second', role: 'Intern' });
  const res = await request(app).get('/api/applications');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.length, 2);
  assert.strictEqual(res.body[0].company, 'Second');
});

test('PUT updates the status', async () => {
  const created = await request(app).post('/api/applications').send(validApp);
  const res = await request(app)
    .put(`/api/applications/${created.body._id}`)
    .send({ status: 'Interview' });
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.status, 'Interview');
});

test('PUT with an invalid status returns 400', async () => {
  const created = await request(app).post('/api/applications').send(validApp);
  const res = await request(app)
    .put(`/api/applications/${created.body._id}`)
    .send({ status: 'abc' });
  assert.strictEqual(res.status, 400);
});

test('PUT with a malformed id returns 400', async () => {
  const res = await request(app).put('/api/applications/123').send({ status: 'Offer' });
  assert.strictEqual(res.status, 400);
  assert.match(res.body.message, /Invalid application id/);
});

test('PUT with an unknown id returns 404', async () => {
  const id = new mongoose.Types.ObjectId();
  const res = await request(app).put(`/api/applications/${id}`).send({ status: 'Offer' });
  assert.strictEqual(res.status, 404);
});

test('DELETE removes the application', async () => {
  const created = await request(app).post('/api/applications').send(validApp);
  const res = await request(app).delete(`/api/applications/${created.body._id}`);
  assert.strictEqual(res.status, 200);
  const list = await request(app).get('/api/applications');
  assert.strictEqual(list.body.length, 0);
});

test('DELETE with a malformed id returns 400', async () => {
  const res = await request(app).delete('/api/applications/123');
  assert.strictEqual(res.status, 400);
});

test('DELETE with an unknown id returns 404', async () => {
  const id = new mongoose.Types.ObjectId();
  const res = await request(app).delete(`/api/applications/${id}`);
  assert.strictEqual(res.status, 404);
});

test('an unknown route returns 404', async () => {
  const res = await request(app).get('/api/nothing');
  assert.strictEqual(res.status, 404);
});
