// Backend model for InternFlow applications
// Uses Mongoose with CommonJS; fields are defined here.

const mongoose = require('mongoose');

// Schema definition: maps Application documents to the database
const applicationSchema = new mongoose.Schema({
  company: { type: String, required: true, trim: true },   // name of the company (trimmed)
  role: { type: String, required: true, trim: true },     // user's role (trimmed)
  status: {
    type: String,
    enum: ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'],
    default: 'Applied'                                     // starts as Applied unless changed
  },
  deadline: { type: Date },                                // optional due date
  notes: { type: String }                                  // optional free-form notes
},
{ timestamps: true }) // automatically adds createdAt & updatedAt dates

// Export the model so other code can create/query Applications
module.exports = mongoose.model('Application', applicationSchema);