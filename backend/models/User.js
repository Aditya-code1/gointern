const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'company', 'admin'], default: 'student' },
  // Student fields
  skills: [String],
  education: String,
  resume: String,
  resumeName: String,
  avatar: String,
  
  // Company fields
  companyWebsite: String,
 companyPhone: String,
 companyAddress: String,
gstNumber: String,
companySize: String,
industryType: String,
  companyName: String,
  companyDescription: String,
  isApproved: { type: Boolean, default: false },
}, { timestamps: true })

module.exports = mongoose.model('User', userSchema)