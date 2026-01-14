import { Router } from 'express'
import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
} from '../controllers/orderController'
import { authenticate, authorize } from '../middleware/auth'

const router = Router()

// All order routes require authentication
router.use(authenticate)

// Create order (Customer only)
router.post('/', authorize('CUSTOMER'), createOrder)

// Get orders (Customer gets their orders, Merchant gets their shop orders)
router.get('/', getOrders)

// Get single order
router.get('/:id', getOrderById)

// Update order status (Merchant only)
router.patch('/:id/status', authorize('MERCHANT'), updateOrderStatus)

// Cancel order (Customer or Merchant)
router.post('/:id/cancel', cancelOrder)

export default router
