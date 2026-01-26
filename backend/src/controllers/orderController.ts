import { Request, Response } from 'express'
import { Order, IOrder } from '../models/Order'
import { Product } from '../models/Product'
import { AuthRequest } from '../middleware/auth'

// Create new order (Customer only)
export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { items, deliveryAddress, paymentMethod } = req.body

    if (!req.user || req.user.role !== 'CUSTOMER') {
      return res.status(403).json({ success: false, message: 'Only customers can create orders' })
    }

    // Validation
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Order items are required' })
    }

    if (!deliveryAddress || !deliveryAddress.street || !deliveryAddress.city || !deliveryAddress.state || !deliveryAddress.pincode) {
      return res.status(400).json({ success: false, message: 'Complete delivery address is required' })
    }

    if (!paymentMethod || !['RAZORPAY', 'COD'].includes(paymentMethod)) {
      return res.status(400).json({ success: false, message: 'Valid payment method is required' })
    }

    // Validate items and calculate total
    let totalAmount = 0
    const orderItems: any[] = []
    let merchantId: string | null = null

    for (const item of items) {
      const product = await Product.findById(item.productId)

      if (!product) {
        return res.status(400).json({ success: false, message: `Product ${item.productId} not found` })
      }

      if (!product.isAvailable || product.stock <= 0) {
        return res.status(400).json({ success: false, message: `Product ${product.name} is out of stock` })
      }

      // Check if merchantId is consistent (all items should be from same merchant)
      if (!merchantId) {
        merchantId = product.merchantId.toString()
      } else if (product.merchantId.toString() !== merchantId) {
        return res.status(400).json({ success: false, message: 'All items must be from the same merchant' })
      }

      // Find price for the selected unit
      const priceUnit = product.pricePerUnit.find((p) => p.unit === item.unit)
      if (!priceUnit) {
        return res.status(400).json({ success: false, message: `Invalid unit ${item.unit} for product ${product.name}` })
      }

      const itemTotal = priceUnit.price * item.quantity
      totalAmount += itemTotal

      orderItems.push({
        productId: product._id,
        productName: product.name,
        unit: item.unit,
        quantity: item.quantity,
        price: priceUnit.price,
        quality: 'STANDARD',
      })
    }

    if (!merchantId) {
      return res.status(400).json({ success: false, message: 'Invalid merchant' })
    }

    // Add delivery fee (₹30)
    const deliveryFee = 30
    totalAmount += deliveryFee

    // Create order
    const order = new Order({
      customerId: req.user._id,
      merchantId,
      items: orderItems,
      totalAmount,
      paymentMethod,
      paymentStatus: paymentMethod === 'COD' ? 'PENDING' : 'PENDING',
      status: 'PLACED',
      deliveryAddress,
    })

    await order.save()

    // Update product stock (reduce stock)
    for (const item of orderItems) {
      const product = await Product.findById(item.productId)
      if (product) {
        // Convert unit to kg for stock reduction
        let kgReduction = 0
        switch (item.unit) {
          case '1kg':
            kgReduction = item.quantity
            break
          case '500g':
            kgReduction = item.quantity * 0.5
            break
          case '250g':
            kgReduction = item.quantity * 0.25
            break
          case '100g':
            kgReduction = item.quantity * 0.1
            break
          default:
            kgReduction = item.quantity
        }
        product.stock = Math.max(0, product.stock - kgReduction)
        product.isAvailable = product.stock > 0
        await product.save()
      }
    }

    const populatedOrder = await Order.findById(order._id)
      .populate('customerId', 'name email')
      .populate('merchantId', 'name email')

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      order: populatedOrder,
    })
  } catch (error: any) {
    console.error('Create order error:', error)
    res.status(500).json({ success: false, message: 'Server error', error: error.message })
  }
}

// Get orders (Customer gets their orders, Merchant gets orders for their shop)
export const getOrders = async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.query
    const authReq = req as AuthRequest

    if (!authReq.user) {
      return res.status(401).json({ success: false, message: 'Authentication required' })
    }

    let query: any = {}

    if (authReq.user.role === 'CUSTOMER') {
      query.customerId = authReq.user._id
    } else if (authReq.user.role === 'MERCHANT') {
      query.merchantId = authReq.user._id
    }

    if (status && status !== 'all') {
      query.status = status
    }

    const orders = await Order.find(query)
      .populate('customerId', 'name email phone')
      .populate('merchantId', 'name email phone')
      .sort({ createdAt: -1 })

    res.json({
      success: true,
      count: orders.length,
      orders,
    })
  } catch (error: any) {
    console.error('Get orders error:', error)
    res.status(500).json({ success: false, message: 'Server error', error: error.message })
  }
}

// Get single order by ID
export const getOrderById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params
    const authReq = req as AuthRequest

    if (!authReq.user) {
      return res.status(401).json({ success: false, message: 'Authentication required' })
    }

    const order = await Order.findById(id)
      .populate('customerId', 'name email phone')
      .populate('merchantId', 'name email phone')

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' })
    }

    // Check if user has access to this order
    if (authReq.user.role === 'CUSTOMER' && order.customerId.toString() !== authReq.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Access denied' })
    }

    if (authReq.user.role === 'MERCHANT' && order.merchantId.toString() !== authReq.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Access denied' })
    }

    res.json({
      success: true,
      order,
    })
  } catch (error: any) {
    console.error('Get order error:', error)
    res.status(500).json({ success: false, message: 'Server error', error: error.message })
  }
}

// Update order status (Merchant only)
export const updateOrderStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params
    const { status } = req.body

    if (!req.user || req.user.role !== 'MERCHANT') {
      return res.status(403).json({ success: false, message: 'Only merchants can update order status' })
    }

    const validStatuses = ['PLACED', 'ACCEPTED', 'PACKED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED']
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Valid status is required' })
    }

    const order = await Order.findById(id)

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' })
    }

    // Check if order belongs to the merchant
    if (order.merchantId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'You can only update orders for your shop' })
    }

    // Prevent going backwards in status
    const statusOrder = ['PLACED', 'ACCEPTED', 'PACKED', 'OUT_FOR_DELIVERY', 'DELIVERED']
    const currentIndex = statusOrder.indexOf(order.status)
    const newIndex = statusOrder.indexOf(status)

    if (newIndex < currentIndex && status !== 'CANCELLED') {
      return res.status(400).json({ success: false, message: 'Cannot revert order status' })
    }

    order.status = status as any

    // If order is delivered, mark payment as paid for COD
    if (status === 'DELIVERED' && order.paymentMethod === 'COD' && order.paymentStatus === 'PENDING') {
      order.paymentStatus = 'PAID'
    }

    await order.save()

    const populatedOrder = await Order.findById(order._id)
      .populate('customerId', 'name email phone')
      .populate('merchantId', 'name email phone')

    res.json({
      success: true,
      message: 'Order status updated successfully',
      order: populatedOrder,
    })
  } catch (error: any) {
    console.error('Update order status error:', error)
    res.status(500).json({ success: false, message: 'Server error', error: error.message })
  }
}

// Cancel order (Customer can cancel PLACED orders, Merchant can cancel any order)
export const cancelOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params

    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Authentication required' })
    }

    const order = await Order.findById(id)

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' })
    }

    // Check access
    if (req.user.role === 'CUSTOMER' && order.customerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Access denied' })
    }

    if (req.user.role === 'MERCHANT' && order.merchantId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Access denied' })
    }

    // Customer can only cancel PLACED orders
    if (req.user.role === 'CUSTOMER' && order.status !== 'PLACED') {
      return res.status(400).json({ success: false, message: 'You can only cancel orders that are PLACED' })
    }

    // Restore product stock
    for (const item of order.items) {
      const product = await Product.findById(item.productId)
      if (product) {
        // Convert unit to kg for stock restoration
        let kgRestoration = 0
        switch (item.unit) {
          case '1kg':
            kgRestoration = item.quantity
            break
          case '500g':
            kgRestoration = item.quantity * 0.5
            break
          case '250g':
            kgRestoration = item.quantity * 0.25
            break
          case '100g':
            kgRestoration = item.quantity * 0.1
            break
          default:
            kgRestoration = item.quantity
        }
        product.stock += kgRestoration
        product.isAvailable = product.stock > 0
        await product.save()
      }
    }

    order.status = 'CANCELLED'
    if (order.paymentStatus === 'PENDING') {
      order.paymentStatus = 'FAILED'
    }

    await order.save()

    res.json({
      success: true,
      message: 'Order cancelled successfully',
      order,
    })
  } catch (error: any) {
    console.error('Cancel order error:', error)
    res.status(500).json({ success: false, message: 'Server error', error: error.message })
  }
}
