const router = require('express').Router()
const {
  apply, myApplications, getApplicants, updateStatus
} = require('../controllers/applicationController')
const { protect, authorize } = require('../middleware/authMiddleware')
const User = require('../models/User')

router.post('/apply/:internshipId', protect, authorize('student'), apply)
router.get('/my', protect, authorize('student'), myApplications)
router.get('/applicants/:internshipId', protect, authorize('company'), getApplicants)
router.put('/:id/status', protect, authorize('company'), updateStatus)

// Get student profile — now includes resume and avatar
router.get('/student/:id', protect, authorize('company'), async (req, res) => {
  try {
    const student = await User.findById(req.params.id)
      .select('-password')
    if (!student) return res.status(404).json({ message: 'Student not found' })
    res.json(student)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router