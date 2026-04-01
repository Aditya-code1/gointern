const mongoose = require('mongoose')

const ApplicationSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  internship: { type: mongoose.Schema.Types.ObjectId, ref: 'Internship', required: true },
  status: {
    type: String,
    enum: ['pending', 'shortlisted', 'accepted', 'rejected'],
    default: 'pending'
  },
  // ✅ New fields
  coverLetter: { type: String, default: '' },
  availability: { type: String, default: 'immediate' },
  answers: [{ question: String, answer: String }],
}, { timestamps: true })

module.exports = mongoose.model('Application', ApplicationSchema)