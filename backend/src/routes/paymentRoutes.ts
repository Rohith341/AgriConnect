import express from 'express'
import { createRazorpayOrder, verifyRazorpayPayment, razorpayWebhookHandler } from '../controllers/paymentController'

const router = express.Router()

// Create a Razorpay order (returns razorpay order object)
router.post('/razorpay/create-order', createRazorpayOrder)

// Verify payment signature sent from frontend (after payment completes)
router.post('/razorpay/verify', verifyRazorpayPayment)

// Webhook route - use raw body to verify signature
router.post('/razorpay/webhook', express.raw({ type: 'application/json' }), razorpayWebhookHandler)

export default router
