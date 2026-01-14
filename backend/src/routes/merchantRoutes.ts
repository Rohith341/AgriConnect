import { Router } from 'express'
import {
  getDashboardStats,
  getShopStatus,
  updateShopStatus,
  getAnalytics,
} from '../controllers/merchantController'
import { authenticate, authorize } from '../middleware/auth'

const router = Router()

// All merchant routes require authentication
router.use(authenticate)
router.use(authorize('MERCHANT'))

router.get('/dashboard/stats', getDashboardStats)
router.get('/shop/status', getShopStatus)
router.patch('/shop/status', updateShopStatus)
router.get('/analytics', getAnalytics)

export default router
