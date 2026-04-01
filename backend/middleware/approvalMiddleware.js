const requireApproval = (req, res, next) => {
  if (req.user.role === 'company' && !req.user.isApproved) {
    return res.status(403).json({ 
      message: 'Your company account is pending admin approval. You cannot perform this action yet.' 
    })
  }
  next()
}

module.exports = requireApproval