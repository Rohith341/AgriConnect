import { Router, Request, Response, NextFunction } from 'express'
import { upload, uploadImage } from '../controllers/uploadController'
import { authenticate, authorize } from '../middleware/auth'
import multer from 'multer'

const router = Router()

// Error handler for multer
const handleMulterError = (err: any, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ success: false, message: 'File size too large. Maximum size is 5MB.' })
    }
    return res.status(400).json({ success: false, message: err.message })
  }
  if (err) {
    return res.status(400).json({ success: false, message: err.message || 'File upload error' })
  }
  next()
}

// Upload image route (Merchant only)
router.post(
  '/image',
  authenticate,
  authorize('MERCHANT'),
  upload.single('image'),
  handleMulterError,
  uploadImage
)

export default router
