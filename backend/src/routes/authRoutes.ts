import { Router } from 'express'
import { register, login, getMe } from '../controllers/authController'
import { sendOTP, verifyOTP, resendOTP } from '../controllers/otpController'
import { authenticate } from '../middleware/auth'

const router = Router()

// Public routes
router.post('/send-otp', sendOTP)
router.post('/verify-otp', verifyOTP)
router.post('/resend-otp', resendOTP)
router.post('/register', register)
router.post('/login', login)

// Protected route
router.get('/me', authenticate, getMe)

export default router
