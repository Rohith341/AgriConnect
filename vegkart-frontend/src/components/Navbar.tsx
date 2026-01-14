import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'

export const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  let itemCount = 0
  try {
    const cart = useCart()
    itemCount = cart.itemCount
  } catch {
    // Cart context not available (shouldn't happen, but safe fallback)
  }
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
    setMobileMenuOpen(false)
  }

  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:py-4">
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <span className="inline-flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 font-semibold text-sm md:text-base">
            VK
          </span>
          <div className="hidden sm:block">
            <div className="text-base md:text-lg font-bold text-slate-900">VegKart</div>
            <p className="text-[10px] md:text-xs text-slate-500">From farm to plate, fairly.</p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-6 text-sm text-slate-700">
          {isAuthenticated ? (
            <>
              {user?.role === 'CUSTOMER' && (
                <>
                  <Link to="/customer/products" className="hover:text-emerald-600 transition-colors px-2 py-1">
                    Products
                  </Link>
                  <Link to="/customer/cart" className="relative hover:text-emerald-600 transition-colors px-2 py-1">
                    Cart
                    {itemCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                        {itemCount > 9 ? '9+' : itemCount}
                      </span>
                    )}
                  </Link>
                  <Link to="/customer/orders" className="hover:text-emerald-600 transition-colors px-2 py-1">
                    Orders
                  </Link>
                </>
              )}
              {user?.role === 'MERCHANT' && (
                <>
                  <Link to="/merchant/dashboard" className="hover:text-emerald-600 transition-colors px-2 py-1">
                    Dashboard
                  </Link>
                  <Link to="/merchant/products" className="hover:text-emerald-600 transition-colors px-2 py-1">
                    Products
                  </Link>
                  <Link to="/merchant/orders" className="hover:text-emerald-600 transition-colors px-2 py-1">
                    Orders
                  </Link>
                </>
              )}
              <div className="flex items-center gap-2 lg:gap-3 ml-2 pl-2 lg:pl-4 border-l border-slate-200">
                <span className="text-xs text-slate-500 hidden lg:inline">{user?.name}</span>
                <button
                  onClick={handleLogout}
                  className="rounded-full border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-emerald-500 hover:text-emerald-600 transition-colors"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-full border border-emerald-500 px-3 py-1.5 text-xs font-medium text-emerald-600 hover:bg-emerald-50 transition-colors">
                Login
              </Link>
              <Link to="/signup" className="rounded-full bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors">
                Get started
              </Link>
            </>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          {isAuthenticated && user?.role === 'CUSTOMER' && itemCount > 0 && (
            <Link to="/customer/cart" className="relative p-2">
              <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="absolute top-0 right-0 bg-emerald-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {itemCount > 9 ? '9+' : itemCount}
              </span>
            </Link>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:text-emerald-600 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <nav className="px-4 py-4 space-y-3">
            {isAuthenticated ? (
              <>
                {user?.role === 'CUSTOMER' && (
                  <>
                    <Link
                      to="/customer/products"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 rounded-lg text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors font-medium"
                    >
                      Products
                    </Link>
                    <Link
                      to="/customer/cart"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 rounded-lg text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors font-medium flex items-center justify-between"
                    >
                      <span>Cart</span>
                      {itemCount > 0 && (
                        <span className="bg-emerald-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                          {itemCount}
                        </span>
                      )}
                    </Link>
                    <Link
                      to="/customer/orders"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 rounded-lg text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors font-medium"
                    >
                      Orders
                    </Link>
                  </>
                )}
                {user?.role === 'MERCHANT' && (
                  <>
                    <Link
                      to="/merchant/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 rounded-lg text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors font-medium"
                    >
                      Dashboard
                    </Link>
                    <Link
                      to="/merchant/products"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 rounded-lg text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors font-medium"
                    >
                      Products
                    </Link>
                    <Link
                      to="/merchant/orders"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 rounded-lg text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors font-medium"
                    >
                      Orders
                    </Link>
                    <Link
                      to="/merchant/analytics"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 rounded-lg text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors font-medium"
                    >
                      Analytics
                    </Link>
                    <Link
                      to="/merchant/farmer-tools"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 rounded-lg text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors font-medium"
                    >
                      Farmer Tools
                    </Link>
                  </>
                )}
                <div className="pt-3 border-t border-slate-200">
                  <div className="px-4 py-2 text-xs text-slate-500 mb-2">Logged in as {user?.name}</div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors font-medium"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-lg text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors font-medium text-center border-2 border-emerald-500"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors font-medium text-center"
                >
                  Get started
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
