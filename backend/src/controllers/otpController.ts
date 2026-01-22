import { Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { User } from '../models/User'

const twilio = require('twilio')

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production'

// Initialize Twilio client
const getTwilioClient = () => {
  const accountSid = process.env.TWILIO_ACCOUNT_SID
  const authToken = process.env.TWILIO_AUTH_TOKEN

  if (!accountSid || !authToken) {
    return null
  }
  return twilio(accountSid, authToken)
}

// In-memory OTP store (replace with Redis in production)
const otpStore: Map<string, { otp: string; expiresAt: number; attempts: number }> = new Map()

// Generate a 6-digit OTP
const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

// Send SMS via Twilio
const sendSMS = async (phone: string, message: string): Promise<boolean> => {
  try {
    const client = getTwilioClient()
    const twilioPhone = process.env.TWILIO_PHONE_NUMBER

    // If Twilio not configured or phone number empty, skip SMS
    if (!client || !twilioPhone || twilioPhone.trim() === '') {
      console.log('ℹ️ Twilio SMS not configured - using test mode')
      return false
    }

    // Always use +91 country code for India
    const formattedPhone = phone.startsWith('+') ? phone : `+91${phone}`

    await client.messages.create({
      body: message,
      from: twilioPhone,
      to: formattedPhone,
    })

    console.log(`✅ SMS sent to ${formattedPhone}`)
    return true
  } catch (error: any) {
    console.error('❌ Failed to send SMS:', error.message)
    console.log('ℹ️ Falling back to test mode - OTP will display on screen')
    return false
  }
}

// Send OTP to phone number (for now, just store it in memory and log it)
export const sendOTP = async (req: Request, res: Response) => {
  try {
    const { phone, email } = req.body

    if (!phone || !email) {
      return res.status(400).json({ success: false, message: 'Phone and email are required' })
    }

    // Clean phone - remove any non-digit characters
    const cleanPhone = phone.toString().replace(/[^\d]/g, '')

    // Validate phone format (10 digits)
    if (!/^[0-9]{10}$/.test(cleanPhone)) {
      return res.status(400).json({ success: false, message: 'Invalid phone number. Please enter 10 digits.' })
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email: email.toLowerCase() }, { phone: cleanPhone }],
    })
    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: 'User already exists with this email or phone' })
    }

    // Generate OTP
    const otp = generateOTP()
    const expiresAt = Date.now() + 10 * 60 * 1000 // 10 minutes

    // Store OTP
    otpStore.set(cleanPhone, { otp, expiresAt, attempts: 0 })

    // Try to send SMS
    const smsMessage = `Your AgriConnect OTP is: ${otp}. Valid for 10 minutes. Do not share with anyone.`
    const smsSent = await sendSMS(cleanPhone, smsMessage)

    if (smsSent) {
      console.log(`✅ OTP sent successfully via SMS to +91${cleanPhone}`)
    } else {
      console.warn(`⚠️ SMS failed - OTP stored locally for testing: ${otp}`)
    }

    return res.json({
      success: true,
      message: smsSent ? 'OTP sent to your phone' : 'OTP generated (SMS not configured)',
      phone: `+91 ${cleanPhone}`,
      // Remove in production - only for testing if SMS fails
      testOtp: process.env.NODE_ENV === 'development' ? otp : undefined,
    })
  } catch (error: any) {
    console.error('❌ sendOTP error:', error)
    return res.status(500).json({ success: false, message: error.message || 'Server error' })
  }
}

// Verify OTP
export const verifyOTP = async (req: Request, res: Response) => {
  try {
    const { phone, otp } = req.body

    if (!phone || !otp) {
      return res.status(400).json({ success: false, message: 'Phone and OTP are required' })
    }

    const cleanPhone = phone.toString().replace(/[^\d]/g, '')
    const otpData = otpStore.get(cleanPhone)

    if (!otpData) {
      console.log(`❌ OTP not found for phone: ${cleanPhone}`)
      return res.status(400).json({ success: false, message: 'OTP not found or expired' })
    }

    // Check if OTP has expired
    if (Date.now() > otpData.expiresAt) {
      otpStore.delete(cleanPhone)
      console.log(`❌ OTP expired for phone: ${cleanPhone}`)
      return res.status(400).json({ success: false, message: 'OTP has expired' })
    }

    // Check attempts (max 5 attempts)
    if (otpData.attempts >= 5) {
      otpStore.delete(cleanPhone)
      return res.status(400).json({ success: false, message: 'Too many attempts. Please request a new OTP' })
    }

    // Verify OTP
    if (otpData.otp !== otp) {
      otpData.attempts += 1
      console.log(`❌ Invalid OTP for ${cleanPhone}. Attempt ${otpData.attempts}/5`)
      return res.status(400).json({ success: false, message: `Invalid OTP (${5 - otpData.attempts} attempts remaining)` })
    }

    // OTP verified successfully, remove it from store
    otpStore.delete(cleanPhone)
    console.log(`✅ OTP verified successfully for ${cleanPhone}`)

    // Generate temporary token for signup completion
    const tempToken = jwt.sign({ phone: cleanPhone, verified: true }, JWT_SECRET, { expiresIn: '15m' })

    return res.json({
      success: true,
      message: 'OTP verified successfully',
      tempToken,
    })
  } catch (error: any) {
    console.error('❌ verifyOTP error:', error)
    return res.status(500).json({ success: false, message: error.message || 'Server error' })
  }
}

// Resend OTP
export const resendOTP = async (req: Request, res: Response) => {
  try {
    const { phone } = req.body

    if (!phone) {
      return res.status(400).json({ success: false, message: 'Phone is required' })
    }

    const cleanPhone = phone.toString().replace(/[^\d]/g, '')

    // Check if previous OTP still valid
    const existingOtp = otpStore.get(cleanPhone)
    if (existingOtp && Date.now() < existingOtp.expiresAt - 4 * 60 * 1000) {
      // Don't allow resend if OTP is still valid for more than 6 minutes
      return res.status(400).json({
        success: false,
        message: 'Please wait before requesting a new OTP',
      })
    }

    // Generate new OTP
    const newOtp = generateOTP()
    const expiresAt = Date.now() + 10 * 60 * 1000

    otpStore.set(cleanPhone, { otp: newOtp, expiresAt, attempts: 0 })

    // Try to send SMS
    const smsMessage = `Your AgriConnect OTP is: ${newOtp}. Valid for 10 minutes. Do not share with anyone.`
    const smsSent = await sendSMS(cleanPhone, smsMessage)

    if (smsSent) {
      console.log(`✅ OTP resent successfully via SMS to +91${cleanPhone}`)
    } else {
      console.warn(`⚠️ SMS failed - OTP stored locally for testing: ${newOtp}`)
    }

    return res.json({
      success: true,
      message: smsSent ? 'OTP resent to your phone' : 'OTP regenerated (SMS not configured)',
      phone: `+91 ${cleanPhone}`,
      // Remove in production - only for testing if SMS fails
      testOtp: process.env.NODE_ENV === 'development' ? newOtp : undefined,
    })
  } catch (error: any) {
    console.error('❌ resendOTP error:', error)
    return res.status(500).json({ success: false, message: error.message || 'Server error' })
  }
}
