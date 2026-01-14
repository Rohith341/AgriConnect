import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import api from '../../utils/api'

export const MerchantDashboard = () => {
  const { token } = useAuth()
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    activeProducts: 0,
    pendingOrders: 0,
  })
  const [shopStatus, setShopStatus] = useState(true)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      if (!token) {
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)

        // Fetch stats
        const statsResponse = await api.get<{ success: boolean; stats: typeof stats }>(
          '/merchant/dashboard/stats'
        )

        if (statsResponse.data.success) {
          setStats(statsResponse.data.stats)
        }

        // Fetch shop status
        const statusResponse = await api.get<{ success: boolean; isShopOpen: boolean }>(
          '/merchant/shop/status'
        )

        if (statusResponse.data.success) {
          setShopStatus(statusResponse.data.isShopOpen)
        }
      } catch (err) {
        console.error('Error fetching dashboard data:', err)
        setError(err instanceof Error ? err.message : 'Failed to load dashboard data')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [token])

  const handleToggleShop = async () => {
    if (!token) return

    try {
      const newStatus = !shopStatus
      const response = await api.patch<{ success: boolean; isShopOpen: boolean }>(
        '/merchant/shop/status',
        { isShopOpen: newStatus }
      )

      if (response.data.success) {
        setShopStatus(response.data.isShopOpen)
      }
    } catch (err) {
      console.error('Error updating shop status:', err)
      alert(err instanceof Error ? err.message : 'Failed to update shop status')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50/30 to-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mb-4"></div>
          <p className="text-slate-500">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/30 to-slate-50">
      <div className="mx-auto max-w-7xl px-3 sm:px-4 py-4 sm:py-6 md:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1 sm:mb-2">Dashboard</h1>
          <p className="text-sm sm:text-base md:text-lg text-slate-600">Welcome back! Here's your shop overview.</p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid gap-4 sm:gap-6 mb-6 sm:mb-8 grid-cols-2 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border-2 border-slate-200 bg-white p-3 sm:p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 mb-1">Total Orders</div>
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900">{stats.totalOrders}</div>
          </div>
          
          <div className="rounded-xl border-2 border-slate-200 bg-white p-3 sm:p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg bg-emerald-100 flex items-center justify-center">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 mb-1">Total Revenue</div>
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-emerald-600">₹{stats.totalRevenue.toLocaleString()}</div>
          </div>
          
          <div className="rounded-xl border-2 border-slate-200 bg-white p-3 sm:p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 mb-1">Active Products</div>
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900">{stats.activeProducts}</div>
          </div>
          
          <div className="rounded-xl border-2 border-slate-200 bg-white p-3 sm:p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg bg-yellow-100 flex items-center justify-center">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 mb-1">Pending Orders</div>
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-yellow-600">{stats.pendingOrders}</div>
          </div>
        </div>

        {/* Quick Actions and Shop Status */}
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
          <div className="rounded-xl border-2 border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">Quick Actions</h2>
            </div>
            <div className="space-y-2 sm:space-y-3">
              <Link
                to="/merchant/products"
                className="block rounded-lg border-2 border-slate-200 p-3 sm:p-4 md:p-5 hover:border-emerald-500 hover:bg-emerald-50 transition-all group touch-manipulation"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-emerald-100 flex items-center justify-center group-hover:bg-emerald-200 transition-colors flex-shrink-0">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm sm:text-base font-semibold text-slate-900">Manage Products</div>
                    <div className="text-xs sm:text-sm text-slate-600">Add, edit, or update stock</div>
                  </div>
                </div>
              </Link>

              <Link
                to="/merchant/orders"
                className="block rounded-lg border-2 border-slate-200 p-3 sm:p-4 md:p-5 hover:border-emerald-500 hover:bg-emerald-50 transition-all group touch-manipulation"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors flex-shrink-0">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm sm:text-base font-semibold text-slate-900">View Orders</div>
                    <div className="text-xs sm:text-sm text-slate-600">Process and track orders</div>
                  </div>
                </div>
              </Link>

              <Link
                to="/merchant/analytics"
                className="block rounded-lg border-2 border-slate-200 p-3 sm:p-4 md:p-5 hover:border-emerald-500 hover:bg-emerald-50 transition-all group touch-manipulation"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-purple-100 flex items-center justify-center group-hover:bg-purple-200 transition-colors flex-shrink-0">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm sm:text-base font-semibold text-slate-900">Analytics</div>
                    <div className="text-xs sm:text-sm text-slate-600">View sales and insights</div>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          <div className="rounded-xl border-2 border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">Shop Status</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <div>
                  <div className="text-sm sm:text-base font-semibold text-slate-900 mb-1">
                    {shopStatus ? 'Shop is Open' : 'Shop is Closed'}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600">
                    {shopStatus ? 'Customers can place orders' : 'No new orders will be accepted'}
                  </div>
                </div>
                <div className={`w-12 h-6 rounded-full transition-colors ${
                  shopStatus ? 'bg-emerald-500' : 'bg-slate-300'
                }`}>
                  <div className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                    shopStatus ? 'translate-x-6' : 'translate-x-0.5'
                  }`}></div>
                </div>
              </div>
              <button
                onClick={handleToggleShop}
                className={`w-full rounded-lg px-4 py-2.5 sm:py-3 text-sm font-semibold transition-colors touch-manipulation ${
                  shopStatus
                    ? 'bg-red-600 text-white hover:bg-red-700'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700'
                }`}
              >
                {shopStatus ? 'Close Shop' : 'Open Shop'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
