import { Router } from 'express'
import { register, login, getMe } from '../controllers/authController'
import { sendOTP, verifyOTP } from '../controllers/otpController'
import { authenticate } from '../middleware/auth'

const router = Router()

// Public routes
router.post('/register', register)
router.post('/login', login)

// OTP routes
router.post('/send-otp', sendOTP)
router.post('/verify-otp', verifyOTP)

// Protected route
router.get('/me', authenticate, getMe)

export default router
