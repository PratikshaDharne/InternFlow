const mongoose = require('mongoose');

// Reject ids that are not valid MongoDB ObjectIds before touching the database
const validateId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Invalid application id' });
  }
  next();
};

module.exports = validateId;
