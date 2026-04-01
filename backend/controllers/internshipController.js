const Internship = require('../models/Internship')

// Get all internships
exports.getAll = async (req, res) => {
  try {
    const { search, location, skills, domain, duration } = req.query
    let query = { isActive: true }

    if (search) query.title = { $regex: search, $options: 'i' }
    if (location) query.location = { $regex: location, $options: 'i' }
    if (skills) query.skills = { $in: skills.split(',') }
    if (domain) query.domain = { $regex: domain, $options: 'i' }
    if (duration) query.duration = { $regex: duration, $options: 'i' }

    const internships = await Internship.find(query)
      .populate('company', 'companyName')
      .sort({ createdAt: -1 })

    res.json(internships)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// Get single internship
exports.getOne = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id)
      .populate('company', 'companyName email')
    if (!internship) return res.status(404).json({ message: 'Internship not found' })
    res.json(internship)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// Create internship
exports.create = async (req, res) => {
  try {
    const internship = await Internship.create({
      ...req.body,
      company: req.user._id,
      companyName: req.user.companyName
    })
    res.status(201).json(internship)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// Update internship
exports.update = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id)
    if (!internship) return res.status(404).json({ message: 'Internship not found' })

    // ✅ Only the company that posted it can edit
    if (internship.company.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this internship' })
    }

    const updated = await Internship.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(updated)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// Delete internship
exports.deleteOne = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id)
    if (!internship) return res.status(404).json({ message: 'Internship not found' })

    // ✅ Only the company that posted it OR admin can delete
    if (
      internship.company.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ message: 'Not authorized to delete this internship' })
    }

    await Internship.findByIdAndDelete(req.params.id)
    res.json({ message: 'Internship deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// Get company's own internships
exports.getMyInternships = async (req, res) => {
  try {
    const internships = await Internship.find({ company: req.user._id })
    res.json(internships)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}