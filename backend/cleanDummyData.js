require('dotenv').config()
const mongoose = require('mongoose')
const User = require('./models/User')
const Application = require('./models/Application')
const Internship = require('./models/Internship')

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log('✅ Connected to MongoDB')

  // Delete all non-demo users (keep only admin, demo student, demo company)
  const keepEmails = [
    'admin@gointern.com',
    'student@gointern.com',
    'company@gointern.com'
  ]

  const deleted = await User.deleteMany({ email: { $nin: keepEmails } })
  console.log(`🗑 Deleted ${deleted.deletedCount} dummy users`)

  // Delete all applications
  const apps = await Application.deleteMany({})
  console.log(`🗑 Deleted ${apps.deletedCount} dummy applications`)

  // Delete internships NOT belonging to demo company
  const demoCompany = await User.findOne({ email: 'company@gointern.com' })
  const interns = await Internship.deleteMany({ company: { $ne: demoCompany?._id } })
  console.log(`🗑 Deleted ${interns.deletedCount} dummy internships`)

  console.log('✅ Database cleaned! Only demo accounts remain.')
  mongoose.disconnect()
})