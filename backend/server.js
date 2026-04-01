const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use('/uploads', express.static('uploads'))

// Routes
app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/internships', require('./routes/internshipRoutes'))
app.use('/api/applications', require('./routes/applicationRoutes'))
app.use('/api/admin', require('./routes/adminRoutes'))
app.use('/api/chatbot', require('./routes/chatbotRoutes'))
app.use('/api/upload', require('./routes/uploadRoutes'))


// Test route
app.get('/', (req, res) => {
  res.json({ message: '🚀 GoIntern API is running!' })
})

// Connect DB and start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Connected')
    app.listen(process.env.PORT, () => {
      console.log(`🚀 Server running on port ${process.env.PORT}`)
    })
  })
  .catch(err => {
    console.log('❌ DB Error:', err.message)
  })  