const mongoose = require('mongoose')

const internshipSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  company: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  companyName: String,
  skills: [String],
  location: String,
  duration: String,
  domain: String,
  stipend: String,
  deadline: Date,
  deadline: { type: Date, default: null },
  isActive: { type: Boolean, default: true },
  // Add this field to your Internship schema
questions: [{ type: String }],
}, { timestamps: true })

module.exports = mongoose.model('Internship', internshipSchema)