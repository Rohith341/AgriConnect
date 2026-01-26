import nodemailer from 'nodemailer'
import crypto from 'crypto'

// Email configuration using environment variables
const transporter = nodemailer.createTransport({
  service: 'gmail', // or 'outlook' for Microsoft
  auth: {
    user: process.env.EMAIL_USER, // Your Gmail address
    pass: process.env.EMAIL_PASS, // Your Gmail App Password (not regular password)
  },
  // Alternative: Use Outlook if Gmail doesn't work
  // service: 'outlook',
  // auth: {
  //   user: process.env.EMAIL_USER,
  //   pass: process.env.EMAIL_PASS,
  // },
})

// Verify email configuration on startup
transporter.verify((error: any, success: any) => {
  if (error) {
    console.error('Email service configuration error:', error)
    console.log('⚠️ Email service not configured - password reset will be simulated')
  } else {
    console.log('✅ Email service is ready to send emails')
  }
})

export interface EmailOptions {
  to: string
  subject: string
  html: string
}

/**
 * Send email using configured transporter
 */
export const sendEmail = async (options: EmailOptions): Promise<void> => {
  try {
    const mailOptions = {
      from: `"AgriConnect" <${process.env.EMAIL_USER}>`,
      to: options.to,
      subject: options.subject,
      html: options.html,
    }

    await transporter.sendMail(mailOptions)
    console.log(`✅ Email sent to ${options.to}`)
  } catch (error) {
    console.error('❌ Error sending email:', error)
    throw new Error('Failed to send email')
  }
}

/**
 * Check if email service is configured
 */
export const isEmailConfigured = (): boolean => {
  return !!(process.env.EMAIL_USER && process.env.EMAIL_PASS)
}

/**
 * Generate password reset token
 */
export const generateResetToken = (): {
  plainToken: string
  hashedToken: string
  resetTokenExpire: Date
} => {
  // Generate a random token
  const resetToken = crypto.randomBytes(32).toString('hex')
  
  // Hash token and save to database
  const hashedToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex')
  
  // Set token expiry (15 minutes)
  const resetTokenExpire = new Date(Date.now() + 15 * 60 * 1000)
  
  return {
    plainToken: resetToken, // Send this to user's email
    hashedToken, // Store this in database
    resetTokenExpire,
  }
}

/**
 * Send password reset email
 */
export const sendPasswordResetEmail = async (email: string, resetToken: string): Promise<void> => {
  const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Password Reset - AgriConnect</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
          background-color: #f4f4f4;
        }
        .container {
          background-color: white;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .header {
          text-align: center;
          margin-bottom: 30px;
        }
        .logo {
          font-size: 28px;
          font-weight: bold;
          color: #10b981;
          margin-bottom: 10px;
        }
        .button {
          display: inline-block;
          padding: 12px 30px;
          background-color: #10b981;
          color: white;
          text-decoration: none;
          border-radius: 5px;
          font-weight: bold;
          margin: 20px 0;
        }
        .button:hover {
          background-color: #059669;
        }
        .footer {
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid #eee;
          text-align: center;
          color: #666;
          font-size: 14px;
        }
        .warning {
          background-color: #fef3c7;
          border: 1px solid #f59e0b;
          padding: 15px;
          border-radius: 5px;
          margin: 20px 0;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">🥬 AgriConnect</div>
          <h2>Password Reset Request</h2>
        </div>
        
        <p>Hello,</p>
        
        <p>We received a request to reset your password for your AgriConnect account. Click the button below to reset your password:</p>
        
        <div style="text-align: center;">
          <a href="${resetUrl}" class="button">Reset Password</a>
        </div>
        
        <div class="warning">
          <strong>Important:</strong> This link will expire in 15 minutes for security reasons. If you didn't request this password reset, please ignore this email.
        </div>
        
        <p>If the button above doesn't work, you can copy and paste this link into your browser:</p>
        <p style="word-break: break-all; color: #10b981;">${resetUrl}</p>
        
        <div class="footer">
          <p>Best regards,<br>The AgriConnect Team</p>
          <p style="font-size: 12px; color: #999;">
            This is an automated message. Please do not reply to this email.
          </p>
        </div>
      </div>
    </body>
    </html>
  `
  
  await sendEmail({
    to: email,
    subject: 'Reset Your AgriConnect Password',
    html,
  })
}

/**
 * Send welcome email after registration
 */
export const sendWelcomeEmail = async (email: string, name: string): Promise<void> => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Welcome to AgriConnect</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
          background-color: #f4f4f4;
        }
        .container {
          background-color: white;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .header {
          text-align: center;
          margin-bottom: 30px;
        }
        .logo {
          font-size: 28px;
          font-weight: bold;
          color: #10b981;
          margin-bottom: 10px;
        }
        .footer {
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid #eee;
          text-align: center;
          color: #666;
          font-size: 14px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">🥬 AgriConnect</div>
          <h2>Welcome to AgriConnect!</h2>
        </div>
        
        <p>Hello ${name},</p>
        
        <p>Welcome to AgriConnect! We're excited to have you join our community of farmers and customers.</p>
        
        <p>With AgriConnect, you can:</p>
        <ul>
          <li>🥬 Browse fresh, locally-grown vegetables</li>
          <li>🛒 Order directly from farmers</li>
          <li>🚚 Get fresh produce delivered to your doorstep</li>
          <li>💚 Support local agriculture</li>
        </ul>
        
        <p>Thank you for choosing AgriConnect. We look forward to serving you!</p>
        
        <div class="footer">
          <p>Best regards,<br>The AgriConnect Team</p>
          <p style="font-size: 12px; color: #999;">
            This is an automated message. Please do not reply to this email.
          </p>
        </div>
      </div>
    </body>
    </html>
  `
  
  await sendEmail({
    to: email,
    subject: 'Welcome to AgriConnect!',
    html,
  })
}
