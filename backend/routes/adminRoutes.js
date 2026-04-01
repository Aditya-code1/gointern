const router = require('express').Router()
const { protect, authorize } = require('../middleware/authMiddleware')
const User = require('../models/User')
const Internship = require('../models/Internship')
const Application = require('../models/Application')

// Get all stats
router.get('/stats', protect, authorize('admin'), async (req, res) => {
  try {
    const students = await User.countDocuments({ role: 'student' })
    const companies = await User.countDocuments({ role: 'company' })
    const internships = await Internship.countDocuments()
    const applications = await Application.countDocuments()
    res.json({ students, companies, internships, applications })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Get all companies
router.get('/companies', protect, authorize('admin'), async (req, res) => {
  try {
    const companies = await User.find({ role: 'company' }).select('-password')
    res.json(companies)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Approve company
router.put('/approve/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isApproved: true },
      { new: true }
    ).select('-password')
    res.json(user)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Get all students
router.get('/students', protect, authorize('admin'), async (req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password')
    res.json(students)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Get all internships (admin)
router.get('/internships', protect, authorize('admin'), async (req, res) => {
  try {
    const internships = await Internship.find()
   .populate('company', 'name email companyName isApproved')
   .sort({ createdAt: -1 })
    res.json(internships)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Delete internship (admin)
router.delete('/internship/:id', protect, authorize('admin'), async (req, res) => {
  try {
    await Internship.findByIdAndDelete(req.params.id)
    res.json({ message: 'Internship removed' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Delete user
router.delete('/user/:id', protect, authorize('admin'), async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id)
    res.json({ message: 'User deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router