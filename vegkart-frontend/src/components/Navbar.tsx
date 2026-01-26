import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'

export const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth()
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
  }

  return (
    <>
      {/* Desktop Navbar - Top */}
      <header className="hidden md:block border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:py-4">
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <span className="inline-flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 font-semibold text-sm md:text-base">
              VK
            </span>
            <div>
              <div className="text-base md:text-lg font-bold text-slate-900">VegKart</div>
              <p className="text-[10px] md:text-xs text-slate-500">From farm to plate, fairly.</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="flex items-center gap-4 lg:gap-6 text-sm text-slate-700">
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
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-50">
        <div className="flex items-center justify-around py-2">
          {isAuthenticated ? (
            <>
              {user?.role === 'CUSTOMER' && (
                <>
                  <Link
                    to="/customer/products"
                    className="flex flex-col items-center gap-1 p-2 text-slate-600 hover:text-emerald-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                    <span className="text-xs font-medium">Products</span>
                  </Link>
                  
                  <Link
                    to="/customer/cart"
                    className="flex flex-col items-center gap-1 p-2 text-slate-600 hover:text-emerald-600 transition-colors relative"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    {itemCount > 0 && (
                      <span className="absolute top-1 right-1 bg-emerald-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                        {itemCount > 9 ? '9+' : itemCount}
                      </span>
                    )}
                    <span className="text-xs font-medium">Cart</span>
                  </Link>
                  
                  <Link
                    to="/customer/orders"
                    className="flex flex-col items-center gap-1 p-2 text-slate-600 hover:text-emerald-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    <span className="text-xs font-medium">Orders</span>
                  </Link>
                  
                  <Link
                    to="/customer/profile"
                    className="flex flex-col items-center gap-1 p-2 text-slate-600 hover:text-emerald-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span className="text-xs font-medium">Profile</span>
                  </Link>
                </>
              )}
              
              {user?.role === 'MERCHANT' && (
                <>
                  <Link
                    to="/merchant/dashboard"
                    className="flex flex-col items-center gap-1 p-2 text-slate-600 hover:text-emerald-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span className="text-xs font-medium">Dashboard</span>
                  </Link>
                  
                  <Link
                    to="/merchant/products"
                    className="flex flex-col items-center gap-1 p-2 text-slate-600 hover:text-emerald-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                    <span className="text-xs font-medium">Products</span>
                  </Link>
                  
                  <Link
                    to="/merchant/orders"
                    className="flex flex-col items-center gap-1 p-2 text-slate-600 hover:text-emerald-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    <span className="text-xs font-medium">Orders</span>
                  </Link>
                  
                  <Link
                    to="/merchant/profile"
                    className="flex flex-col items-center gap-1 p-2 text-slate-600 hover:text-emerald-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span className="text-xs font-medium">Profile</span>
                  </Link>
                </>
              )}
            </>
          ) : (
            <>
              <Link
                to="/"
                className="flex flex-col items-center gap-1 p-2 text-slate-600 hover:text-emerald-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span className="text-xs font-medium">Home</span>
              </Link>
              
              <Link
                to="/login"
                className="flex flex-col items-center gap-1 p-2 text-slate-600 hover:text-emerald-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
                <span className="text-xs font-medium">Login</span>
              </Link>
              
              <Link
                to="/signup"
                className="flex flex-col items-center gap-1 p-2 text-slate-600 hover:text-emerald-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
                <span className="text-xs font-medium">Sign Up</span>
              </Link>
            </>
          )}
        </div>
      </div>
      
      {/* Add padding to bottom of mobile view to account for fixed navbar */}
      <div className="md:hidden h-16"></div>
    </>
  )
}
