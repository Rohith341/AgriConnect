import { Router } from 'express'
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  updateStock,
} from '../controllers/productController'
import { authenticate, authorize } from '../middleware/auth'

const router = Router()

// Public routes
router.get('/', getProducts) // Get all products (with optional filters)
router.get('/:id', getProductById) // Get single product

// Protected routes (Merchant only)
router.post('/', authenticate, authorize('MERCHANT'), createProduct)
router.put('/:id', authenticate, authorize('MERCHANT'), updateProduct)
router.delete('/:id', authenticate, authorize('MERCHANT'), deleteProduct)
router.patch('/:id/stock', authenticate, authorize('MERCHANT'), updateStock)

export default router
