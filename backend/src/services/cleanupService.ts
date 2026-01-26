import { User } from '../models/User'
import { Order } from '../models/Order'

/**
 * Delete customers with no orders in the last 30 days
 */
export const deleteInactiveCustomers = async (): Promise<{ deleted: number; errors: number }> => {
  try {
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    // Find all customer accounts
    const customers = await User.find({ role: 'CUSTOMER' }).select('_id createdAt')

    let deletedCount = 0
    let errorCount = 0

    for (const customer of customers) {
      try {
        // Find the most recent order for this customer
        const lastOrder = await Order.findOne({ customerId: customer._id })
          .sort({ createdAt: -1 })
          .select('createdAt')
          .lean()

        // Determine if customer should be deleted:
        // 1. Customer has no orders at all AND account was created more than 30 days ago
        // 2. Customer's last order was more than 30 days ago
        let shouldDelete = false

        if (!lastOrder) {
          // No orders at all - delete if account is older than 30 days
          if (customer.createdAt < thirtyDaysAgo) {
            shouldDelete = true
          }
        } else {
          // Has orders - delete if last order was more than 30 days ago
          if (lastOrder.createdAt < thirtyDaysAgo) {
            shouldDelete = true
          }
        }

        if (shouldDelete) {
          // Delete all orders for this customer first
          await Order.deleteMany({ customerId: customer._id })
          // Then delete the customer account
          await User.findByIdAndDelete(customer._id)
          deletedCount++
          console.log(`Deleted inactive customer: ${customer._id}`)
        }
      } catch (error) {
        console.error(`Error processing customer ${customer._id}:`, error)
        errorCount++
      }
    }

    return { deleted: deletedCount, errors: errorCount }
  } catch (error) {
    console.error('Error in deleteInactiveCustomers:', error)
    throw error
  }
}

/**
 * Delete orders that were delivered more than 1 week ago
 * Uses updatedAt timestamp as proxy for delivery date when status is DELIVERED
 */
export const deleteOldDeliveredOrders = async (): Promise<{ deleted: number; errors: number }> => {
  try {
    const oneWeekAgo = new Date()
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)

    // Find all orders with DELIVERED status that were updated more than 1 week ago
    // We use updatedAt as a proxy for delivery date since we don't have a separate deliveredAt field
    const result = await Order.deleteMany({
      status: 'DELIVERED',
      updatedAt: { $lt: oneWeekAgo },
    })

    const deletedCount = result.deletedCount || 0

    if (deletedCount > 0) {
      console.log(`Deleted ${deletedCount} old delivered orders`)
    }

    return { deleted: deletedCount, errors: 0 }
  } catch (error) {
    console.error('Error in deleteOldDeliveredOrders:', error)
    throw error
  }
}

/**
 * Run all cleanup tasks
 */
export const runCleanup = async (): Promise<void> => {
  console.log('🧹 Starting cleanup tasks...')
  const startTime = Date.now()

  try {
    // Delete inactive customers
    console.log('📋 Checking for inactive customers...')
    const customerResult = await deleteInactiveCustomers()
    console.log(
      `✅ Inactive customers cleanup: ${customerResult.deleted} deleted, ${customerResult.errors} errors`
    )

    // Delete old delivered orders
    console.log('📦 Checking for old delivered orders...')
    const orderResult = await deleteOldDeliveredOrders()
    console.log(
      `✅ Old orders cleanup: ${orderResult.deleted} deleted, ${orderResult.errors} errors`
    )

    const duration = Date.now() - startTime
    console.log(`✨ Cleanup completed in ${duration}ms`)
  } catch (error) {
    console.error('❌ Cleanup failed:', error)
    throw error
  }
}
