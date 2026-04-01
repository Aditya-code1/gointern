require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const User = require('./models/User')

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log('Connected...')

  // Create admin
  const hashed = await bcrypt.hash('admin123', 10)
  await User.findOneAndUpdate(
    { email: 'admin@gointern.com' },
    {
      name: 'Admin',
      email: 'admin@gointern.com',
      password: hashed,
      role: 'admin',
      isApproved: true
    },
    { upsert: true, new: true }
  )
  console.log('✅ Admin created!')

  // Create demo student
  const hashed2 = await bcrypt.hash('student123', 10)
  await User.findOneAndUpdate(
    { email: 'student@gointern.com' },
    {
      name: 'Aditya Singh',
      email: 'student@gointern.com',
      password: hashed2,
      role: 'student',
      isApproved: true,
      skills: ['React', 'JavaScript'],
      education: 'B.Tech Computer Science'
    },
    { upsert: true, new: true }
  )
  console.log('✅ Demo student created!')

  // Create demo company
  const hashed3 = await bcrypt.hash('company123', 10)
  await User.findOneAndUpdate(
    { email: 'company@gointern.com' },
    {
      name: 'TechCorp India',
      email: 'company@gointern.com',
      password: hashed3,
      role: 'company',
      companyName: 'TechCorp India',
      isApproved: true
    },
    { upsert: true, new: true }
  )
  console.log('✅ Demo company created!')

  mongoose.disconnect()
  console.log('🎉 All done!')
})