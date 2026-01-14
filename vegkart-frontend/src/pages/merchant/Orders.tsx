import { useState, useEffect } from 'react'
import type { Order, OrderStatus } from '../../types'
import { useAuth } from '../../contexts/AuthContext'
import { OrderTimeline } from '../../components/OrderTimeline'
import api from '../../utils/api'

const statusColors: Record<OrderStatus, string> = {
  PLACED: 'bg-blue-100 text-blue-700',
  ACCEPTED: 'bg-yellow-100 text-yellow-700',
  PACKED: 'bg-purple-100 text-purple-700',
  OUT_FOR_DELIVERY: 'bg-indigo-100 text-indigo-700',
  DELIVERED: 'bg-emerald-100 text-emerald-700',
  CANCELLED: 'bg-red-100 text-red-700',
}

const statusFlow: OrderStatus[] = ['PLACED', 'ACCEPTED', 'PACKED', 'OUT_FOR_DELIVERY', 'DELIVERED']

export const MerchantOrders = () => {
  const { token } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filter, setFilter] = useState<OrderStatus | 'ALL'>('ALL')

  useEffect(() => {
    const fetchOrders = async () => {
      if (!token) {
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)
        const params = filter !== 'ALL' ? `?status=${filter}` : ''
        const response = await api.get<{ success: boolean; orders: Order[] }>(
          `/orders${params}`
        )

        if (response.data.success) {
          // Transform backend order format
          const transformedOrders = response.data.orders.map((order: any) => ({
            ...order,
            customerId: typeof order.customerId === 'object' ? order.customerId._id || order.customerId : order.customerId,
            merchantId: typeof order.merchantId === 'object' ? order.merchantId._id || order.merchantId : order.merchantId,
            customerName: order.customerName || (typeof order.customerId === 'object' ? order.customerId?.name : undefined) || 'Unknown Customer',
          }))
          setOrders(transformedOrders)
        } else {
          setError('Failed to load orders')
        }
      } catch (err) {
        console.error('Error fetching orders:', err)
        setError(err instanceof Error ? err.message : 'Failed to load orders')
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [token, filter])

  const handleStatusUpdate = async (orderId: string, newStatus: OrderStatus) => {
    if (!token) return

    try {
      const response = await api.patch<{ success: boolean; order: Order }>(
        `/orders/${orderId}/status`,
        { status: newStatus }
      )

      if (response.data.success) {
        setOrders(orders.map(order => order._id === orderId ? response.data.order : order))
      }
    } catch (err) {
      console.error('Error updating order status:', err)
      alert(err instanceof Error ? err.message : 'Failed to update order status')
    }
  }

  const getNextStatus = (currentStatus: OrderStatus): OrderStatus | null => {
    const currentIndex = statusFlow.indexOf(currentStatus)
    if (currentIndex === -1 || currentIndex === statusFlow.length - 1) {
      return null
    }
    return statusFlow[currentIndex + 1]
  }

  const filteredOrders = filter === 'ALL' ? orders : orders.filter(order => order.status === filter)

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/30 to-slate-50">
      <div className="mx-auto max-w-7xl px-3 sm:px-4 py-4 sm:py-6 md:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1 sm:mb-2">Orders</h1>
          <p className="text-sm sm:text-base text-slate-600">Manage customer orders</p>
        </div>

        {/* Status Filter */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {(['ALL', ...statusFlow] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all touch-manipulation ${
                filter === status
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border-2 border-slate-200'
              }`}
            >
              {status.replace('_', ' ')}
            </button>
          ))}
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-12 sm:py-20">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-emerald-600 mb-4"></div>
              <p className="text-sm sm:text-base text-slate-500">Loading orders...</p>
            </div>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-8 sm:p-12 md:p-16 text-center">
            <svg className="w-16 h-16 sm:w-20 sm:h-20 mx-auto text-slate-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p className="text-base sm:text-lg font-medium text-slate-900 mb-2">No orders found</p>
            <p className="text-sm sm:text-base text-slate-600">Orders will appear here when customers place them</p>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-6">
            {filteredOrders.map((order) => {
              const nextStatus = getNextStatus(order.status)
              return (
                <div key={order._id} className="rounded-xl border-2 border-slate-200 bg-white p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1">Order #{order._id.slice(-6).toUpperCase()}</h3>
                      <p className="text-xs sm:text-sm text-slate-500">Customer: {order.customerName || 'Unknown'}</p>
                      <p className="text-xs text-slate-400 mt-1">
                        {new Date(order.createdAt).toLocaleDateString('en-IN', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                    <span className={`rounded-full px-3 sm:px-4 py-1.5 text-xs font-semibold ${statusColors[order.status]}`}>
                      {order.status.replace('_', ' ')}
                    </span>
                  </div>

                  {/* Order Timeline */}
                  <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-slate-50 rounded-lg">
                    <OrderTimeline currentStatus={order.status} />
                  </div>

                  {/* Order Items */}
                  <div className="mb-4">
                    <h4 className="text-xs sm:text-sm font-semibold text-slate-700 mb-2 sm:mb-3">Order Items</h4>
                    <div className="space-y-2">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center py-2 border-b border-slate-100 last:border-0 text-xs sm:text-sm">
                          <div>
                            <span className="font-medium text-slate-900">{item.productName}</span>
                            <span className="text-slate-500 ml-2">
                              ({item.quantity} × {item.unit})
                            </span>
                          </div>
                          <span className="font-semibold text-slate-900">₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Delivery Address */}
                  {order.deliveryAddress && (
                    <div className="mb-4 p-3 bg-slate-50 rounded-lg">
                      <h4 className="text-xs font-semibold text-slate-500 mb-1">Delivery Address</h4>
                      <p className="text-xs sm:text-sm text-slate-700">
                        {order.deliveryAddress.street}, {order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.pincode}
                      </p>
                    </div>
                  )}

                  {/* Order Summary & Actions */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t-2 border-slate-200 pt-4">
                    <div>
                      <p className="text-xs text-slate-500 mb-1">
                        Payment: <span className="font-medium text-slate-700">{order.paymentMethod}</span>
                      </p>
                      <p className="text-xs text-slate-500">
                        Payment Status: <span className={`font-medium ${
                          order.paymentStatus === 'PAID' ? 'text-emerald-600' : 
                          order.paymentStatus === 'PENDING' ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {order.paymentStatus}
                        </span>
                      </p>
                      <p className="text-lg sm:text-xl font-bold text-emerald-600 mt-2">₹{order.totalAmount}</p>
                    </div>
                    {nextStatus && (
                      <button
                        onClick={() => handleStatusUpdate(order._id, nextStatus)}
                        className="w-full sm:w-auto rounded-lg bg-emerald-600 px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-700 shadow-md hover:shadow-lg transition-all touch-manipulation"
                      >
                        Mark as {nextStatus.replace('_', ' ')}
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
