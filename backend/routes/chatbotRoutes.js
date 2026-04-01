const router = require('express').Router()

const responses = {
  greet: "Hi! 👋 I'm GoIntern Assistant. How can I help you?",
  apply: "To apply: 1) Login as Student 2) Browse Internships 3) Click Apply ✅",
  resume: "Go to Student Dashboard → My Profile → Upload Resume 📄",
  post: "Login as Company → Dashboard → Post Internship 🏢",
  track: "Go to Student Dashboard → My Applications tab 📊",
  register: "Click Get Started → Choose role → Fill details 📝",
  contact: "Email: support@gointern.com 📧",
  default: "Ask me about: applying, resume, posting internships, tracking applications 🤖"
}

const getIntent = (msg) => {
  const m = msg.toLowerCase()
  if (m.includes('hi') || m.includes('hello')) return 'greet'
  if (m.includes('apply')) return 'apply'
  if (m.includes('resume') || m.includes('cv')) return 'resume'
  if (m.includes('post')) return 'post'
  if (m.includes('track') || m.includes('status')) return 'track'
  if (m.includes('register') || m.includes('sign up')) return 'register'
  if (m.includes('contact')) return 'contact'
  return 'default'
}

router.post('/', (req, res) => {
  const { message } = req.body
  const intent = getIntent(message)
  res.json({ reply: responses[intent] })
})

module.exports = router