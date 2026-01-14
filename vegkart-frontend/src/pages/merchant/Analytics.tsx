import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import api from '../../utils/api'

export const MerchantAnalytics = () => {
  const { token } = useAuth()
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month')
  const [analytics, setAnalytics] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    averageOrderValue: 0,
    topProducts: [] as { name: string; sales: number; revenue: number }[],
    salesByDay: [] as { date: string; revenue: number; orders: number }[],
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchAnalytics = async () => {
      if (!token) {
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)
        const response = await api.get<{
          success: boolean
          analytics: {
            revenue: number
            orderCount: number
            averageOrderValue: number
            salesTrend: { date: string; revenue: number; orders: number }[]
            topProducts: { name: string; quantity: number; revenue: number }[]
            period: string
          }
        }>(`/merchant/analytics?period=${timeRange}`)

        if (response.data.success) {
          setAnalytics({
            totalRevenue: response.data.analytics.revenue,
            totalOrders: response.data.analytics.orderCount,
            averageOrderValue: response.data.analytics.averageOrderValue,
            topProducts: response.data.analytics.topProducts.map(p => ({
              name: p.name,
              sales: p.quantity,
              revenue: p.revenue,
            })),
            salesByDay: response.data.analytics.salesTrend.map(item => ({
              date: new Date(item.date).toLocaleDateString('en-IN', { weekday: 'short' }),
              revenue: item.revenue,
              orders: item.orders,
            })),
          })
        } else {
          setError('Failed to load analytics')
        }
      } catch (err) {
        console.error('Error fetching analytics:', err)
        setError(err instanceof Error ? err.message : 'Failed to load analytics')
      } finally {
        setLoading(false)
      }
    }

    fetchAnalytics()
  }, [token, timeRange])

  const maxRevenue = Math.max(...analytics.salesByDay.map((d) => d.revenue), 1)

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50/30 to-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mb-4"></div>
          <p className="text-slate-500">Loading analytics...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/30 to-slate-50">
      <div className="mx-auto max-w-7xl px-3 sm:px-4 py-4 sm:py-6 md:py-8">
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1 sm:mb-2">Sales Analytics</h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-600">Track your sales performance and insights</p>
          </div>
          <div className="flex gap-2">
            {(['week', 'month', 'year'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-colors touch-manipulation ${
                  timeRange === range
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-slate-700 border-2 border-slate-200 hover:border-emerald-500'
                }`}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid gap-4 sm:gap-6 mb-6 sm:mb-8 grid-cols-1 sm:grid-cols-3">
          <div className="rounded-xl border-2 border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
            <div className="text-xs sm:text-sm text-slate-600 mb-1">Total Revenue</div>
            <div className="text-2xl sm:text-3xl font-bold text-emerald-600">₹{analytics.totalRevenue.toLocaleString()}</div>
            <div className="text-xs text-slate-500 mt-1">This {timeRange}</div>
          </div>
          <div className="rounded-xl border-2 border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
            <div className="text-xs sm:text-sm text-slate-600 mb-1">Total Orders</div>
            <div className="text-2xl sm:text-3xl font-bold text-slate-900">{analytics.totalOrders}</div>
            <div className="text-xs text-slate-500 mt-1">This {timeRange}</div>
          </div>
          <div className="rounded-xl border-2 border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
            <div className="text-xs sm:text-sm text-slate-600 mb-1">Average Order Value</div>
            <div className="text-2xl sm:text-3xl font-bold text-slate-900">₹{analytics.averageOrderValue.toFixed(2)}</div>
            <div className="text-xs text-slate-500 mt-1">Per order</div>
          </div>
        </div>

        <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
          {/* Sales Chart */}
          <div className="rounded-xl border-2 border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-4 sm:mb-6">Sales Trend</h2>
            {analytics.salesByDay.length === 0 ? (
              <div className="text-center py-8 text-slate-500 text-sm">No sales data available</div>
            ) : (
              <div className="space-y-3 sm:space-y-4">
                {analytics.salesByDay.map((day, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs sm:text-sm font-medium text-slate-700">{day.date}</span>
                      <span className="text-xs sm:text-sm text-slate-600">₹{day.revenue} ({day.orders} orders)</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2 sm:h-3">
                      <div
                        className="bg-emerald-600 h-2 sm:h-3 rounded-full transition-all"
                        style={{ width: `${(day.revenue / maxRevenue) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Top Products */}
          <div className="rounded-xl border-2 border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-4 sm:mb-6">Top Selling Products</h2>
            {analytics.topProducts.length === 0 ? (
              <div className="text-center py-8 text-slate-500 text-sm">No product data available</div>
            ) : (
              <div className="space-y-3 sm:space-y-4">
                {analytics.topProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-xs sm:text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-medium text-slate-900">{product.name}</div>
                        <div className="text-xs text-slate-500">{product.sales} units sold</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs sm:text-sm font-semibold text-emerald-600">₹{product.revenue}</div>
                      <div className="text-xs text-slate-500">Revenue</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
