import { Link } from 'react-router-dom'

export const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-600 rounded-full mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">AgriConnect</h1>
          <p className="text-slate-600">Direct from farm to your table</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Welcome Back</h2>
            <p className="text-slate-600">Sign in to your account to continue</p>
          </div>

          {/* Login Options */}
          <div className="space-y-4">
            <Link
              to="/login?role=CUSTOMER"
              className="block w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors text-center"
            >
              Sign in as Customer
            </Link>
            
            <Link
              to="/login?role=MERCHANT"
              className="block w-full bg-slate-800 hover:bg-slate-900 text-white font-semibold py-3 px-4 rounded-lg transition-colors text-center"
            >
              Sign in as Merchant
            </Link>
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-slate-500">New to AgriConnect?</span>
            </div>
          </div>

          {/* Sign Up Options */}
          <div className="space-y-3">
            <Link
              to="/signup?role=CUSTOMER"
              className="block w-full border-2 border-slate-300 hover:border-emerald-600 text-slate-700 hover:text-emerald-600 font-medium py-2.5 px-4 rounded-lg transition-colors text-center"
            >
              Create Customer Account
            </Link>
            
            <Link
              to="/signup?role=MERCHANT"
              className="block w-full border-2 border-slate-300 hover:border-slate-800 text-slate-700 hover:text-slate-800 font-medium py-2.5 px-4 rounded-lg transition-colors text-center"
            >
              Create Merchant Account
            </Link>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-slate-500">
          <p>© 2024 AgriConnect. Fresh vegetables, direct delivery.</p>
        </div>
      </div>
    </div>
  )
}
