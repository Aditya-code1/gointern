const router = require('express').Router()
const multer = require('multer')
const path = require('path')
const { protect } = require('../middleware/authMiddleware')
const User = require('../models/User')

// Storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === 'resume') cb(null, 'uploads/resumes/')
    if (file.fieldname === 'avatar') cb(null, 'uploads/avatars/')
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, unique + path.extname(file.originalname))
  }
})

const fileFilter = (req, file, cb) => {
  if (file.fieldname === 'resume') {
    if (file.mimetype === 'application/pdf' ||
        file.mimetype === 'application/msword' ||
        file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      cb(null, true)
    } else {
      cb(new Error('Only PDF and DOC files allowed!'), false)
    }
  }
  if (file.fieldname === 'avatar') {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true)
    } else {
      cb(new Error('Only image files allowed!'), false)
    }
  }
}

const upload = multer({ storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 } })

// Upload resume
router.post('/resume', protect, upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' })
    const resumeUrl = `http://localhost:5000/uploads/resumes/${req.file.filename}`
    await User.findByIdAndUpdate(req.user._id, { resume: resumeUrl })
    res.json({ url: resumeUrl, filename: req.file.originalname })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Upload avatar
router.post('/avatar', protect, upload.single('avatar'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' })
    const avatarUrl = `http://localhost:5000/uploads/avatars/${req.file.filename}`
    await User.findByIdAndUpdate(req.user._id, { avatar: avatarUrl })
    res.json({ url: avatarUrl })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router