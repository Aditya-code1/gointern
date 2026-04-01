const User = require('../models/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { sendCompanyRegistrationEmail, sendWelcomeEmail } = require('../utils/emailService')

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' })
}

// Register
exports.register = async (req, res) => {
  try {
    const {
      name, email, password, role,
      companyName, companyDescription,
      companyWebsite, companyPhone,
      companyAddress, gstNumber,
      companySize, industryType
    } = req.body

    // ✅ 1. Check all basic fields
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' })
    }

    // ✅ 2. Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address' })
    }

    // ✅ 3. Password length
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' })
    }

    // ✅ 4. Company-specific validation
    if (role === 'company') {
      if (!companyName) return res.status(400).json({ message: 'Company name is required' })
      if (!companyPhone) return res.status(400).json({ message: 'Company phone is required' })
      if (!companyAddress) return res.status(400).json({ message: 'Company address is required' })
      if (!gstNumber) return res.status(400).json({ message: 'GST / Registration number is required' })
      if (!companyWebsite) return res.status(400).json({ message: 'Company website is required' })
      if (!companyDescription) return res.status(400).json({ message: 'Company description is required' })

      // ✅ 5. Validate website format
      const urlRegex = /^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w-./?%&=]*)?$/
      if (!urlRegex.test(companyWebsite)) {
        return res.status(400).json({ message: 'Please enter a valid website URL' })
      }

      // ✅ 6. Validate phone number
      const phoneRegex = /^[+]?[\d\s\-()]{10,15}$/
      if (!phoneRegex.test(companyPhone)) {
        return res.status(400).json({ message: 'Please enter a valid phone number' })
      }
    }

    // ✅ 7. Check if email already exists
    const existing = await User.findOne({ email })
    if (existing) return res.status(400).json({ message: 'This email is already registered' })

    const hashed = await bcrypt.hash(password, 10)

    const user = await User.create({
      name,
      email,
      password: hashed,
      role: role || 'student',
      companyName,
      companyDescription,
      companyWebsite,
      companyPhone,
      companyAddress,
      gstNumber,
      companySize,
      industryType,
      isApproved: role === 'company' ? false : true
    })

    // ✅ Send registration email to company
   // ✅ Welcome email for student
if (role === 'student') {
  try {
    await sendWelcomeEmail({ studentEmail: email, studentName: name })
  } catch (emailErr) {
    console.error('Welcome email failed (non-critical):', emailErr.message)
  }
}

// ✅ Registration email for company
if (role === 'company') {
  try {
    await sendCompanyRegistrationEmail({ companyEmail: email, companyName })
  } catch (emailErr) {
    console.error('Registration email failed (non-critical):', emailErr.message)
  }
}

return res.status(201).json({ message: 'Registered successfully' })
    // ✅ Only ONE response here — duplicate removed
    return res.status(201).json({ message: 'Registered successfully' })

  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// Login
exports.login = async (req, res) => {
  const { email, password } = req.body
  try {
    const user = await User.findOne({ email })
    if (!user) return res.status(400).json({ message: 'Invalid email or password' })

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) return res.status(400).json({ message: 'Invalid email or password' })

    if (user.role === 'company' && !user.isApproved) {
      return res.status(403).json({ message: 'Your company account is pending admin approval' })
    }

    res.json({
      token: generateToken(user._id),
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        skills: user.skills,
        education: user.education,
        companyName: user.companyName,
        isApproved: user.isApproved
      }
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// Get current user
exports.getMe = async (req, res) => {
  res.json(req.user)
}