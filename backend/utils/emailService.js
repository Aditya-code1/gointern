const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  }
})

// ✅ Send status email when company accepts/rejects/shortlists student
const sendStatusEmail = async ({ studentEmail, studentName, internshipTitle, companyName, status }) => {
  const statusConfig = {
    accepted: {
      subject: '🎉 Congratulations! You have been Accepted',
      color: '#16a34a',
      bgColor: '#f0fdf4',
      icon: '🎉',
      heading: 'You got the Internship!',
      message: `We are thrilled to inform you that you have been <strong>accepted</strong> for the <strong>${internshipTitle}</strong> internship at <strong>${companyName}</strong>!`,
      action: 'The company will reach out to you shortly with next steps. Get ready to start your journey! 🚀',
      badge: 'ACCEPTED'
    },
    rejected: {
      subject: '📋 Application Update - GoIntern',
      color: '#dc2626',
      bgColor: '#fef2f2',
      icon: '📋',
      heading: 'Application Status Update',
      message: `Thank you for applying for <strong>${internshipTitle}</strong> at <strong>${companyName}</strong>. After careful consideration, the company has decided to move forward with other candidates.`,
      action: "Don't be discouraged! Keep applying — the right opportunity is waiting for you. 💪",
      badge: 'NOT SELECTED'
    },
    shortlisted: {
      subject: '⭐ Great News! You have been Shortlisted',
      color: '#2563eb',
      bgColor: '#eff6ff',
      icon: '⭐',
      heading: "You've been Shortlisted!",
      message: `Exciting news! You have been <strong>shortlisted</strong> for the <strong>${internshipTitle}</strong> internship at <strong>${companyName}</strong>!`,
      action: 'The company is reviewing your profile. You may be contacted for the next round soon. Stay prepared! 📚',
      badge: 'SHORTLISTED'
    }
  }

  const config = statusConfig[status]
  if (!config) return

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${config.subject}</title>
    </head>
    <body style="margin:0;padding:0;background-color:#f3f4f6;font-family:'Segoe UI',Arial,sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:40px 20px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
              <tr>
                <td style="background:linear-gradient(135deg,#2563eb,#1d4ed8);padding:32px;text-align:center;">
                  <h1 style="color:#ffffff;margin:0;font-size:28px;font-weight:800;letter-spacing:-0.5px;">
                    Go<span style="color:#93c5fd;">Intern</span> 🚀
                  </h1>
                  <p style="color:#bfdbfe;margin:8px 0 0;font-size:14px;">Internship Management Platform</p>
                </td>
              </tr>
              <tr>
                <td style="background:${config.bgColor};padding:24px;text-align:center;border-bottom:2px solid ${config.color}20;">
                  <span style="background:${config.color};color:#ffffff;padding:8px 24px;border-radius:50px;font-size:13px;font-weight:700;letter-spacing:1px;">
                    ${config.badge}
                  </span>
                </td>
              </tr>
              <tr>
                <td style="padding:40px 40px 32px;">
                  <p style="font-size:16px;color:#374151;margin:0 0 8px;">Hi <strong>${studentName}</strong>,</p>
                  <h2 style="font-size:24px;color:#111827;margin:16px 0;font-weight:700;">${config.icon} ${config.heading}</h2>
                  <p style="font-size:15px;color:#4b5563;line-height:1.7;margin:0 0 24px;">${config.message}</p>
                  <div style="background:${config.bgColor};border:1px solid ${config.color}30;border-radius:12px;padding:20px;margin:0 0 24px;">
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr><td>
                        <p style="margin:0 0 4px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Internship</p>
                        <p style="margin:0;font-size:18px;font-weight:700;color:#111827;">${internshipTitle}</p>
                      </td></tr>
                      <tr><td style="padding:8px 0;"></td></tr>
                      <tr><td>
                        <p style="margin:0 0 4px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Company</p>
                        <p style="margin:0;font-size:16px;font-weight:600;color:#374151;">🏢 ${companyName}</p>
                      </td></tr>
                      <tr><td style="padding:8px 0;"></td></tr>
                      <tr><td>
                        <p style="margin:0 0 4px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Status</p>
                        <p style="margin:0;font-size:16px;font-weight:700;color:${config.color};">${config.badge}</p>
                      </td></tr>
                    </table>
                  </div>
                  <p style="font-size:15px;color:#4b5563;line-height:1.7;margin:0 0 32px;">${config.action}</p>
                  <div style="text-align:center;margin:0 0 32px;">
                    <a href="http://localhost:5173/student/dashboard"
                      style="background:${config.color};color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:10px;font-size:15px;font-weight:600;display:inline-block;">
                      View My Dashboard →
                    </a>
                  </div>
                  <hr style="border:none;border-top:1px solid #e5e7eb;margin:0 0 24px;">
                  <p style="font-size:13px;color:#9ca3af;text-align:center;margin:0;line-height:1.6;">
                    This email was sent by GoIntern on behalf of ${companyName}.<br>
                    © 2025 GoIntern. All rights reserved.
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `

  await transporter.sendMail({
    from: `"GoIntern 🚀" <${process.env.EMAIL_USER}>`,
    to: studentEmail,
    subject: config.subject,
    html
  })

  console.log(`✅ Status email sent to ${studentEmail} — Status: ${status}`)
}

// ✅ Send welcome email when student registers
const sendWelcomeEmail = async ({ studentEmail, studentName }) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Welcome to GoIntern!</title>
    </head>
    <body style="margin:0;padding:0;background-color:#f3f4f6;font-family:'Segoe UI',Arial,sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:40px 20px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">

              <!-- HEADER -->
              <tr>
                <td style="background:linear-gradient(135deg,#2563eb,#1d4ed8);padding:32px;text-align:center;">
                  <h1 style="color:#ffffff;margin:0;font-size:28px;font-weight:800;">
                    Go<span style="color:#93c5fd;">Intern</span> 🚀
                  </h1>
                  <p style="color:#bfdbfe;margin:8px 0 0;font-size:14px;">Internship Management Platform</p>
                </td>
              </tr>

              <!-- BADGE -->
              <tr>
                <td style="background:#f0fdf4;padding:24px;text-align:center;border-bottom:2px solid #16a34a20;">
                  <span style="background:#16a34a;color:#ffffff;padding:8px 24px;border-radius:50px;font-size:13px;font-weight:700;letter-spacing:1px;">
                    WELCOME TO GOINTERN 🎉
                  </span>
                </td>
              </tr>

              <!-- BODY -->
              <tr>
                <td style="padding:40px 40px 32px;">
                  <p style="font-size:16px;color:#374151;margin:0 0 8px;">Hi <strong>${studentName}</strong>,</p>

                  <h2 style="font-size:24px;color:#111827;margin:16px 0;font-weight:700;">
                    🎉 You're Successfully Registered!
                  </h2>

                  <p style="font-size:15px;color:#4b5563;line-height:1.7;margin:0 0 24px;">
                    Welcome to <strong>GoIntern</strong>! Your account has been created successfully.
                    You are now part of a growing community of students finding their dream internships.
                  </p>

                  <!-- 3 STEPS -->
                  <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:24px;margin:0 0 24px;">
                    <p style="margin:0 0 16px;font-size:15px;font-weight:700;color:#1d4ed8;">🚀 Get Started in 3 Easy Steps:</p>
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr><td style="padding:8px 0;">
                        <table cellpadding="0" cellspacing="0">
                          <tr>
                            <td style="width:36px;height:36px;background:#2563eb;border-radius:50%;text-align:center;vertical-align:middle;">
                              <span style="color:#fff;font-weight:700;font-size:14px;">1</span>
                            </td>
                            <td style="padding-left:12px;">
                              <p style="margin:0;font-size:14px;font-weight:600;color:#1e40af;">Complete Your Profile</p>
                              <p style="margin:2px 0 0;font-size:12px;color:#6b7280;">Add your skills, education and upload your resume</p>
                            </td>
                          </tr>
                        </table>
                      </td></tr>
                      <tr><td style="padding:8px 0;">
                        <table cellpadding="0" cellspacing="0">
                          <tr>
                            <td style="width:36px;height:36px;background:#2563eb;border-radius:50%;text-align:center;vertical-align:middle;">
                              <span style="color:#fff;font-weight:700;font-size:14px;">2</span>
                            </td>
                            <td style="padding-left:12px;">
                              <p style="margin:0;font-size:14px;font-weight:600;color:#1e40af;">Browse Internships</p>
                              <p style="margin:2px 0 0;font-size:12px;color:#6b7280;">Explore hundreds of opportunities from top companies</p>
                            </td>
                          </tr>
                        </table>
                      </td></tr>
                      <tr><td style="padding:8px 0;">
                        <table cellpadding="0" cellspacing="0">
                          <tr>
                            <td style="width:36px;height:36px;background:#2563eb;border-radius:50%;text-align:center;vertical-align:middle;">
                              <span style="color:#fff;font-weight:700;font-size:14px;">3</span>
                            </td>
                            <td style="padding-left:12px;">
                              <p style="margin:0;font-size:14px;font-weight:600;color:#1e40af;">Apply & Track</p>
                              <p style="margin:2px 0 0;font-size:12px;color:#6b7280;">Apply with one click and track your application status</p>
                            </td>
                          </tr>
                        </table>
                      </td></tr>
                    </table>
                  </div>

                  <!-- CTA BUTTON -->
                  <div style="text-align:center;margin:0 0 32px;">
                    <a href="http://localhost:5173/internships"
                      style="background:#2563eb;color:#ffffff;text-decoration:none;padding:14px 40px;border-radius:10px;font-size:16px;font-weight:700;display:inline-block;">
                      Browse Internships Now →
                    </a>
                  </div>

                  <!-- STATS -->
                  <table width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 32px;">
                    <tr>
                      <td style="width:33%;text-align:center;background:#f9fafb;border-radius:12px;padding:16px;">
                        <p style="margin:0;font-size:22px;font-weight:800;color:#2563eb;">150+</p>
                        <p style="margin:4px 0 0;font-size:12px;color:#6b7280;">Internships</p>
                      </td>
                      <td style="width:4px;"></td>
                      <td style="width:33%;text-align:center;background:#f9fafb;border-radius:12px;padding:16px;">
                        <p style="margin:0;font-size:22px;font-weight:800;color:#16a34a;">85+</p>
                        <p style="margin:4px 0 0;font-size:12px;color:#6b7280;">Companies</p>
                      </td>
                      <td style="width:4px;"></td>
                      <td style="width:33%;text-align:center;background:#f9fafb;border-radius:12px;padding:16px;">
                        <p style="margin:0;font-size:22px;font-weight:800;color:#9333ea;">2400+</p>
                        <p style="margin:4px 0 0;font-size:12px;color:#6b7280;">Students</p>
                      </td>
                    </tr>
                  </table>

                  <hr style="border:none;border-top:1px solid #e5e7eb;margin:0 0 24px;">

                  <p style="font-size:13px;color:#9ca3af;text-align:center;margin:0;line-height:1.6;">
                    You received this email because you registered on GoIntern.<br>
                    © 2025 GoIntern. All rights reserved.
                  </p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `

  await transporter.sendMail({
    from: `"GoIntern 🚀" <${process.env.EMAIL_USER}>`,
    to: studentEmail,
    subject: '🎉 Welcome to GoIntern! Start Browsing Internships',
    html
  })

  console.log(`✅ Welcome email sent to ${studentEmail}`)
}

// ✅ Send registration confirmation email to company
const sendCompanyRegistrationEmail = async ({ companyEmail, companyName }) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Company Registration Received</title>
    </head>
    <body style="margin:0;padding:0;background-color:#f3f4f6;font-family:'Segoe UI',Arial,sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:40px 20px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
              <tr>
                <td style="background:linear-gradient(135deg,#2563eb,#1d4ed8);padding:32px;text-align:center;">
                  <h1 style="color:#ffffff;margin:0;font-size:28px;font-weight:800;">
                    Go<span style="color:#93c5fd;">Intern</span> 🚀
                  </h1>
                  <p style="color:#bfdbfe;margin:8px 0 0;font-size:14px;">Internship Management Platform</p>
                </td>
              </tr>
              <tr>
                <td style="background:#fefce8;padding:24px;text-align:center;border-bottom:2px solid #eab30820;">
                  <span style="background:#d97706;color:#ffffff;padding:8px 24px;border-radius:50px;font-size:13px;font-weight:700;letter-spacing:1px;">
                    PENDING APPROVAL
                  </span>
                </td>
              </tr>
              <tr>
                <td style="padding:40px 40px 32px;">
                  <p style="font-size:16px;color:#374151;margin:0 0 8px;">Hi <strong>${companyName}</strong>,</p>
                  <h2 style="font-size:24px;color:#111827;margin:16px 0;font-weight:700;">⏳ Registration Received!</h2>
                  <p style="font-size:15px;color:#4b5563;line-height:1.7;margin:0 0 24px;">
                    Thank you for registering on <strong>GoIntern</strong>! We have received your company registration request and it is currently under review by our admin team.
                  </p>
                  <div style="background:#fef9c3;border:1px solid #fde047;border-radius:12px;padding:20px;margin:0 0 24px;">
                    <p style="margin:0;color:#854d0e;font-size:14px;line-height:1.6;">
                      ⚠️ <strong>Important:</strong> Your account will not be active until our admin approves your registration. This usually takes <strong>24-48 hours</strong>.
                    </p>
                  </div>
                  <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:20px;margin:0 0 24px;">
                    <p style="margin:0 0 12px;font-size:15px;font-weight:700;color:#166534;">✅ Once approved, you can:</p>
                    <p style="margin:0;color:#166534;font-size:14px;line-height:2;">
                      📋 Post internship opportunities<br>
                      👥 Review student applications<br>
                      ⭐ Shortlist promising candidates<br>
                      ✅ Accept or reject applicants<br>
                      📊 View application analytics
                    </p>
                  </div>
                  <p style="font-size:15px;color:#4b5563;line-height:1.7;margin:0 0 32px;">
                    We will send you another email once your account has been approved.
                  </p>
                  <hr style="border:none;border-top:1px solid #e5e7eb;margin:0 0 24px;">
                  <p style="font-size:13px;color:#9ca3af;text-align:center;margin:0;line-height:1.6;">
                    © 2025 GoIntern. All rights reserved.
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `

  await transporter.sendMail({
    from: `"GoIntern 🚀" <${process.env.EMAIL_USER}>`,
    to: companyEmail,
    subject: '⏳ Company Registration Received - Pending Approval | GoIntern',
    html
  })

  console.log(`✅ Registration email sent to ${companyEmail}`)
}

// ✅ Send approval email when admin approves company
const sendCompanyApprovalEmail = async ({ companyEmail, companyName }) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Company Approved</title>
    </head>
    <body style="margin:0;padding:0;background-color:#f3f4f6;font-family:'Segoe UI',Arial,sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:40px 20px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
              <tr>
                <td style="background:linear-gradient(135deg,#2563eb,#1d4ed8);padding:32px;text-align:center;">
                  <h1 style="color:#ffffff;margin:0;font-size:28px;font-weight:800;">
                    Go<span style="color:#93c5fd;">Intern</span> 🚀
                  </h1>
                  <p style="color:#bfdbfe;margin:8px 0 0;font-size:14px;">Internship Management Platform</p>
                </td>
              </tr>
              <tr>
                <td style="background:#f0fdf4;padding:24px;text-align:center;border-bottom:2px solid #16a34a20;">
                  <span style="background:#16a34a;color:#ffffff;padding:8px 24px;border-radius:50px;font-size:13px;font-weight:700;letter-spacing:1px;">
                    APPROVED ✅
                  </span>
                </td>
              </tr>
              <tr>
                <td style="padding:40px 40px 32px;">
                  <p style="font-size:16px;color:#374151;margin:0 0 8px;">Hi <strong>${companyName}</strong>,</p>
                  <h2 style="font-size:24px;color:#111827;margin:16px 0;font-weight:700;">🎉 Your Company is Approved!</h2>
                  <p style="font-size:15px;color:#4b5563;line-height:1.7;margin:0 0 24px;">
                    Great news! Your company account on <strong>GoIntern</strong> has been <strong>approved</strong> by our admin team. You can now login and start posting internships!
                  </p>
                  <div style="text-align:center;margin:0 0 32px;">
                    <a href="http://localhost:5173/login"
                      style="background:#16a34a;color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:10px;font-size:15px;font-weight:600;display:inline-block;">
                      Login to Dashboard →
                    </a>
                  </div>
                  <hr style="border:none;border-top:1px solid #e5e7eb;margin:0 0 24px;">
                  <p style="font-size:13px;color:#9ca3af;text-align:center;margin:0;line-height:1.6;">
                    © 2025 GoIntern. All rights reserved.
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `

  await transporter.sendMail({
    from: `"GoIntern 🚀" <${process.env.EMAIL_USER}>`,
    to: companyEmail,
    subject: '🎉 Your Company Account is Approved! | GoIntern',
    html
  })

  console.log(`✅ Approval email sent to ${companyEmail}`)
}

// ✅ Export all functions including new sendWelcomeEmail
module.exports = {
  sendStatusEmail,
  sendWelcomeEmail,
  sendCompanyRegistrationEmail,
  sendCompanyApprovalEmail
}