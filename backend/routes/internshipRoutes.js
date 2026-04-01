const router = require('express').Router()
const {
  getAll, getOne, getMyInternships, create, update, deleteOne
} = require('../controllers/internshipController')
const { protect, authorize } = require('../middleware/authMiddleware')
const requireApproval = require('../middleware/approvalMiddleware')

// ✅ /my MUST be before /:id
router.get('/my', protect, authorize('company'), getMyInternships)

// Public routes
router.get('/', getAll)
router.get('/:id', getOne)

// Company - must be logged in AND approved
router.post('/', protect, authorize('company'), requireApproval, create)
router.put('/:id', protect, authorize('company'), requireApproval, update)
router.delete('/:id', protect, authorize(['company', 'admin']), requireApproval, deleteOne)

module.exports = router