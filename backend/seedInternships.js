require('dotenv').config()
const mongoose = require('mongoose')
const Internship = require('./models/Internship')
const User = require('./models/User')

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log('Connected...')

  // Get company user
  const company = await User.findOne({ email: 'company@gointern.com' })

  if (!company) {
    console.log('❌ Company not found! Run createAdmin.js first')
    mongoose.disconnect()
    return
  }

  // Delete existing internships
  await Internship.deleteMany({})

  // Create sample internships
  await Internship.insertMany([
    {
      title: 'React Developer Intern',
      description: 'Work on exciting React projects with our frontend team. You will build user interfaces and work with modern web technologies.',
      company: company._id,
      companyName: 'TechCorp India',
      skills: ['React', 'JavaScript', 'CSS'],
      location: 'Remote',
      duration: '3 Months',
      stipend: '₹10,000/month',
      isActive: true
    },
    {
      title: 'Backend Developer Intern',
      description: 'Build REST APIs and work with databases. Great opportunity to learn Node.js and MongoDB in a real project.',
      company: company._id,
      companyName: 'TechCorp India',
      skills: ['Node.js', 'MongoDB', 'Express'],
      location: 'Bangalore',
      duration: '2 Months',
      stipend: '₹8,000/month',
      isActive: true
    },
    {
      title: 'UI/UX Design Intern',
      description: 'Design beautiful user interfaces for mobile and web apps. Work with Figma and collaborate with developers.',
      company: company._id,
      companyName: 'TechCorp India',
      skills: ['Figma', 'Adobe XD', 'Canva'],
      location: 'Mumbai',
      duration: '3 Months',
      stipend: '₹6,000/month',
      isActive: true
    },
    {
      title: 'Data Science Intern',
      description: 'Work on real-world data science and ML projects. Analyze large datasets and build predictive models.',
      company: company._id,
      companyName: 'TechCorp India',
      skills: ['Python', 'Machine Learning', 'SQL'],
      location: 'Hyderabad',
      duration: '6 Months',
      stipend: '₹12,000/month',
      isActive: true
    },
    {
      title: 'Android Developer Intern',
      description: 'Build Android apps for thousands of users. Work with Kotlin and Firebase in a fast-paced environment.',
      company: company._id,
      companyName: 'TechCorp India',
      skills: ['Kotlin', 'Android Studio', 'Firebase'],
      location: 'Pune',
      duration: '3 Months',
      stipend: '₹9,000/month',
      isActive: true
    },
    {
      title: 'Digital Marketing Intern',
      description: 'Help grow our brand through digital channels. Learn SEO, social media marketing and Google Ads.',
      company: company._id,
      companyName: 'TechCorp India',
      skills: ['SEO', 'Social Media', 'Google Ads'],
      location: 'Remote',
      duration: '2 Months',
      stipend: '₹5,000/month',
      isActive: true
    }
  ])

  console.log('✅ Internships created!')
  mongoose.disconnect()
  console.log('🎉 Done!')
})