const mongoose = require('mongoose');

const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

// Structure of one internship application
const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, 'Company is required'],
      trim: true,
      maxlength: [100, 'Company must be 100 characters or fewer'],
    },
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
      maxlength: [100, 'Role must be 100 characters or fewer'],
    },
    status: {
      type: String,
      enum: { values: STATUSES, message: '{VALUE} is not a valid status' },
      default: 'Applied',
    },
    deadline: { type: Date },
    notes: { type: String, trim: true, maxlength: [500, 'Notes must be 500 characters or fewer'] },
  },
  { timestamps: true } // adds createdAt and updatedAt
);

module.exports = mongoose.model('Application', applicationSchema);
