import { Request, Response } from 'express'
import { runCleanup } from '../services/cleanupService'

/**
 * Manual cleanup endpoint (for testing or manual triggers)
 * Should be protected in production
 */
export const manualCleanup = async (req: Request, res: Response) => {
  try {
    console.log('Manual cleanup triggered')
    await runCleanup()

    res.json({
      success: true,
      message: 'Cleanup completed successfully',
      timestamp: new Date().toISOString(),
    })
  } catch (error: any) {
    console.error('Manual cleanup error:', error)
    res.status(500).json({
      success: false,
      message: 'Cleanup failed',
      error: error.message,
    })
  }
}
