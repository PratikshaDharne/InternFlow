const Application = require('../models/Application');

// Only these fields may be set by the client (ignores anything else in the body)
const ALLOWED_FIELDS = ['company', 'role', 'status', 'deadline', 'notes'];

const pickAllowedFields = (body = {}) => {
  const data = {};
  for (const field of ALLOWED_FIELDS) {
    if (body[field] !== undefined) data[field] = body[field];
  }
  if (data.deadline === '') data.deadline = null; // empty date input = no deadline
  return data;
};

// Turn a Mongoose validation error into one readable sentence
const validationMessage = (err) =>
  Object.values(err.errors).map((e) => e.message).join(', ');

// GET /api/applications - all applications, newest first
const getApplications = async (req, res, next) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 });
    res.json(applications);
  } catch (err) {
    next(err);
  }
};

// POST /api/applications - create one
const createApplication = async (req, res, next) => {
  try {
    const application = await Application.create(pickAllowedFields(req.body));
    res.status(201).json(application);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: validationMessage(err) });
    }
    next(err);
  }
};

// PUT /api/applications/:id - update one
const updateApplication = async (req, res, next) => {
  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      pickAllowedFields(req.body),
      { returnDocument: 'after', runValidators: true } // return the updated version and check the rules
    );
    if (!application) return res.status(404).json({ message: 'Application not found' });
    res.json(application);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: validationMessage(err) });
    }
    next(err);
  }
};

// DELETE /api/applications/:id - delete one
const deleteApplication = async (req, res, next) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) return res.status(404).json({ message: 'Application not found' });
    res.json({ message: 'Application deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getApplications, createApplication, updateApplication, deleteApplication };
