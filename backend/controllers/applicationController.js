const Application = require('../models/Application')
const { sendStatusEmail } = require('../utils/emailService')

// ✅ Apply with coverLetter, availability and answers
exports.apply = async (req, res) => {
  try {
    // ✅ Check deadline
    const Internship = require('../models/Internship')
    const internship = await Internship.findById(req.params.internshipId)
    if (!internship) return res.status(404).json({ message: 'Internship not found' })

    if (internship.deadline && new Date(internship.deadline) < new Date()) {
      return res.status(400).json({ message: 'Application deadline has passed' })
    }

    const exists = await Application.findOne({
      student: req.user._id,
      internship: req.params.internshipId
    })
    if (exists) return res.status(400).json({ message: 'Already applied' })

    const app = await Application.create({
      student: req.user._id,
      internship: req.params.internshipId,
      coverLetter: req.body.coverLetter || '',
      availability: req.body.availability || 'immediate',
      answers: req.body.answers || []
    })
    res.status(201).json(app)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
// ✅ Get my applications (student)
exports.myApplications = async (req, res) => {
  try {
    const apps = await Application.find({ student: req.user._id })
      .populate('internship')
    res.json(apps)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// ✅ Get applicants (company) — now includes coverLetter, availability, answers
exports.getApplicants = async (req, res) => {
  try {
    const apps = await Application.find({ internship: req.params.internshipId })
      .populate('student', 'name email skills education resume resumeName avatar')
      .select('student status coverLetter availability answers createdAt')
    res.json(apps)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// ✅ Get single student profile (company views student)
exports.getStudentProfile = async (req, res) => {
  try {
    const Application = require('../models/Application')
    const User = require('../models/User')
    const student = await User.findById(req.params.studentId)
      .select('-password')
    if (!student) return res.status(404).json({ message: 'Student not found' })
    res.json(student)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// ✅ Update status + send email
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body
    const application = await Application.findById(req.params.id)
      .populate('student', 'name email')
      .populate('internship', 'title companyName')

    if (!application) return res.status(404).json({ message: 'Application not found' })

    application.status = status
    await application.save()

    try {
      await sendStatusEmail({
        studentEmail: application.student.email,
        studentName: application.student.name,
        internshipTitle: application.internship.title,
        companyName: application.internship.companyName,
        status
      })
    } catch (emailErr) {
      console.error('Email sending failed (non-critical):', emailErr.message)
    }

    res.json(application)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}