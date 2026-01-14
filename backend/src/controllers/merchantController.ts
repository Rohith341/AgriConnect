import { Request, Response } from 'express'
import { AuthRequest } from '../middleware/auth'
import { MerchantSettings } from '../models/MerchantSettings'
import { Order } from '../models/Order'
import { Product } from '../models/Product'

// Get merchant dashboard stats
export const getDashboardStats = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user || req.user.role !== 'MERCHANT') {
      return res.status(403).json({ success: false, message: 'Only merchants can access dashboard' })
    }

    const merchantId = req.user._id

    // Get total orders
    const totalOrders = await Order.countDocuments({ merchantId })

    // Get total revenue (sum of all delivered orders)
    const revenueOrders = await Order.find({
      merchantId,
      status: 'DELIVERED',
      paymentStatus: 'PAID',
    })

    const totalRevenue = revenueOrders.reduce((sum, order) => sum + order.totalAmount, 0)

    // Get active products
    const activeProducts = await Product.countDocuments({
      merchantId,
      isAvailable: true,
    })

    // Get pending orders
    const pendingOrders = await Order.countDocuments({
      merchantId,
      status: { $in: ['PLACED', 'ACCEPTED', 'PACKED', 'OUT_FOR_DELIVERY'] },
    })

    res.json({
      success: true,
      stats: {
        totalOrders,
        totalRevenue,
        activeProducts,
        pendingOrders,
      },
    })
  } catch (error: any) {
    console.error('Get dashboard stats error:', error)
    res.status(500).json({ success: false, message: 'Server error', error: error.message })
  }
}

// Get shop status
export const getShopStatus = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user || req.user.role !== 'MERCHANT') {
      return res.status(403).json({ success: false, message: 'Only merchants can access shop status' })
    }

    const merchantId = req.user._id

    let settings = await MerchantSettings.findOne({ merchantId })

    if (!settings) {
      // Create default settings if not exists
      settings = new MerchantSettings({
        merchantId,
        isShopOpen: true,
      })
      await settings.save()
    }

    res.json({
      success: true,
      isShopOpen: settings.isShopOpen,
    })
  } catch (error: any) {
    console.error('Get shop status error:', error)
    res.status(500).json({ success: false, message: 'Server error', error: error.message })
  }
}

// Update shop status
export const updateShopStatus = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user || req.user.role !== 'MERCHANT') {
      return res.status(403).json({ success: false, message: 'Only merchants can update shop status' })
    }

    const { isShopOpen } = req.body
    const merchantId = req.user._id

    if (typeof isShopOpen !== 'boolean') {
      return res.status(400).json({ success: false, message: 'isShopOpen must be a boolean' })
    }

    let settings = await MerchantSettings.findOne({ merchantId })

    if (!settings) {
      settings = new MerchantSettings({
        merchantId,
        isShopOpen,
      })
    } else {
      settings.isShopOpen = isShopOpen
    }

    await settings.save()

    res.json({
      success: true,
      message: 'Shop status updated successfully',
      isShopOpen: settings.isShopOpen,
    })
  } catch (error: any) {
    console.error('Update shop status error:', error)
    res.status(500).json({ success: false, message: 'Server error', error: error.message })
  }
}

// Get analytics data
export const getAnalytics = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user || req.user.role !== 'MERCHANT') {
      return res.status(403).json({ success: false, message: 'Only merchants can access analytics' })
    }

    const merchantId = req.user._id
    const { period = 'month' } = req.query // day, week, month, year

    // Calculate date range
    const now = new Date()
    let startDate = new Date()

    switch (period) {
      case 'day':
        startDate.setDate(now.getDate() - 1)
        break
      case 'week':
        startDate.setDate(now.getDate() - 7)
        break
      case 'month':
        startDate.setMonth(now.getMonth() - 1)
        break
      case 'year':
        startDate.setFullYear(now.getFullYear() - 1)
        break
      default:
        startDate.setMonth(now.getMonth() - 1)
    }

    // Get orders in period
    const orders = await Order.find({
      merchantId,
      createdAt: { $gte: startDate },
      status: 'DELIVERED',
    }).sort({ createdAt: 1 })

    // Calculate revenue
    const revenue = orders.reduce((sum, order) => sum + order.totalAmount, 0)

    // Calculate order count
    const orderCount = orders.length

    // Calculate average order value
    const averageOrderValue = orderCount > 0 ? revenue / orderCount : 0

    // Get sales trend (daily breakdown)
    const salesTrend: { date: string; revenue: number; orders: number }[] = []
    const dateMap = new Map<string, { revenue: number; orders: number }>()

    orders.forEach((order) => {
      const dateStr = order.createdAt.toISOString().split('T')[0]
      const existing = dateMap.get(dateStr) || { revenue: 0, orders: 0 }
      dateMap.set(dateStr, {
        revenue: existing.revenue + order.totalAmount,
        orders: existing.orders + 1,
      })
    })

    dateMap.forEach((value, date) => {
      salesTrend.push({ date, ...value })
    })

    salesTrend.sort((a, b) => a.date.localeCompare(b.date))

    // Get top selling products
    const productSales = new Map<string, { name: string; quantity: number; revenue: number }>()

    orders.forEach((order) => {
      order.items.forEach((item) => {
        const existing = productSales.get(item.productId.toString()) || {
          name: item.productName,
          quantity: 0,
          revenue: 0,
        }
        productSales.set(item.productId.toString(), {
          name: item.productName,
          quantity: existing.quantity + item.quantity,
          revenue: existing.revenue + item.price * item.quantity,
        })
      })
    })

    const topProducts = Array.from(productSales.values())
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10)

    res.json({
      success: true,
      analytics: {
        revenue,
        orderCount,
        averageOrderValue,
        salesTrend,
        topProducts,
        period,
      },
    })
  } catch (error: any) {
    console.error('Get analytics error:', error)
    res.status(500).json({ success: false, message: 'Server error', error: error.message })
  }
}
