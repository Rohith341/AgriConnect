import { Router, Request, Response } from 'express'
import { manualCleanup } from '../controllers/cleanupController'

const router = Router()

// Manual cleanup endpoint
// Protected by secret key in environment variable CLEANUP_SECRET
// Usage: POST /api/cleanup/run?secret=your-secret-key
router.post('/run', (req: Request, res: Response) => {
  const secret = req.query.secret || req.body.secret
  const expectedSecret = process.env.CLEANUP_SECRET || 'dev-cleanup-secret-change-in-production'

  if (secret !== expectedSecret) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: Invalid secret key',
    })
  }

  // Call the cleanup controller
  manualCleanup(req, res)
})

export default router
