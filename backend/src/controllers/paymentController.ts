import { Request, Response } from 'express'
import crypto from 'crypto'
const Razorpay = require('razorpay')
import { Order } from '../models/Order'

// Do not read env vars at module load time — read them when needed
const createRazorpayInstance = () => {
  const key_id = process.env.RAZORPAY_KEY_ID
  const key_secret = process.env.RAZORPAY_KEY_SECRET
  if (!key_id || !key_secret) return null
  return new Razorpay({ key_id, key_secret })
}

// Create a Razorpay order and optionally attach it to an existing Order document
export const createRazorpayOrder = async (req: Request, res: Response) => {
  try {
    const { amount, currency = 'INR', receipt, orderId } = req.body
    if (!amount || isNaN(Number(amount))) {
      return res.status(400).json({ success: false, message: 'Invalid amount' })
    }

    // Razorpay expects amount in paise (integer)
    const amountPaise = Math.round(Number(amount) * 100)

    const options = {
      amount: amountPaise,
      currency,
      receipt: receipt || `rcpt_${Date.now()}`,
      payment_capture: 1,
    }

    const razorpay = createRazorpayInstance()
    if (!razorpay) {
      return res.status(500).json({ success: false, message: 'Razorpay keys not configured' })
    }

    const order = await razorpay.orders.create(options)

    // If we have an internal Order id, attach the razorpay order id
    if (orderId) {
      await Order.findByIdAndUpdate(orderId, {
        razorpayOrderId: order.id,
        paymentMethod: 'RAZORPAY',
      })
    }

    return res.json({ success: true, order })
  } catch (error: any) {
    console.error('createRazorpayOrder error', error)
    return res.status(500).json({ success: false, message: error.message || 'Server error' })
  }
}

// Verify a payment signature received from the frontend
export const verifyRazorpayPayment = async (req: Request, res: Response) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Missing required fields' })
    }

    const key_secret = process.env.RAZORPAY_KEY_SECRET || ''
    const hmac = crypto.createHmac('sha256', key_secret)
    hmac.update(`${razorpay_order_id}|${razorpay_payment_id}`)
    const generatedSignature = hmac.digest('hex')

    if (generatedSignature === razorpay_signature) {
      // Mark order as PAID in DB
      if (orderId) {
        await Order.findByIdAndUpdate(orderId, {
          paymentStatus: 'PAID',
          razorpayPaymentId: razorpay_payment_id,
        })
      } else {
        await Order.findOneAndUpdate(
          { razorpayOrderId: razorpay_order_id },
          { paymentStatus: 'PAID', razorpayPaymentId: razorpay_payment_id }
        )
      }

      return res.json({ success: true, message: 'Payment verified' })
    }

    return res.status(400).json({ success: false, message: 'Invalid signature' })
  } catch (error: any) {
    console.error('verifyRazorpayPayment error', error)
    return res.status(500).json({ success: false, message: error.message || 'Server error' })
  }
}

// Webhook endpoint to receive Razorpay events (payment.captured, order.paid, etc.)
export const razorpayWebhookHandler = async (req: Request, res: Response) => {
  try {
    // For webhook verification we expect raw body; ts-node-dev will still supply a Buffer on req.body
    const signature = (req.headers['x-razorpay-signature'] || '') as string
    const webhook_secret = process.env.RAZORPAY_WEBHOOK_SECRET || ''
    if (!webhook_secret) {
      console.warn('RAZORPAY_WEBHOOK_SECRET not configured')
      return res.status(500).send('Webhook secret not configured')
    }

    const rawBody = req.body instanceof Buffer ? req.body : Buffer.from(JSON.stringify(req.body))
    const expectedSignature = crypto.createHmac('sha256', webhook_secret).update(rawBody).digest('hex')

    if (expectedSignature !== signature) {
      console.warn('Invalid webhook signature', { expectedSignature, signature })
      return res.status(400).send('Invalid signature')
    }

    const payload = JSON.parse(rawBody.toString())
    const event = payload.event

    // Handle payment captured / order paid
    if (event === 'payment.captured' || event === 'order.paid') {
      // payload structure may differ; try to locate payment entity
      const paymentEntity = payload.payload?.payment?.entity || payload.payload?.order?.entity || payload.payload
      const razorpayPaymentId = paymentEntity?.id || paymentEntity?.payment_id
      const razorpayOrderId = paymentEntity?.order_id || paymentEntity?.id || payload.payload?.order?.entity?.id

      if (razorpayOrderId) {
        await Order.findOneAndUpdate(
          { razorpayOrderId },
          { paymentStatus: 'PAID', razorpayPaymentId: razorpayPaymentId }
        )
      }
    }

    // Respond quickly to the webhook
    return res.json({ status: 'ok' })
  } catch (error: any) {
    console.error('razorpayWebhookHandler error', error)
    return res.status(500).send('server error')
  }
}
