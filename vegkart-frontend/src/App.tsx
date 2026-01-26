import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { CartProvider } from './contexts/CartContext'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Navbar } from './components/Navbar'

// Pages
import { Landing } from './pages/Landing'
import { Login } from './pages/Login'
import { Signup } from './pages/Signup'
import { ForgotPassword } from './pages/ForgotPassword'
import { ResetPassword } from './pages/ResetPassword'
import { CustomerProducts } from './pages/customer/Products'
import { CustomerCart } from './pages/customer/Cart'
import { CustomerOrders } from './pages/customer/Orders'
import { CustomerCheckout } from './pages/customer/Checkout'
import { CustomerProfile } from './pages/customer/Profile'
import { MerchantDashboard } from './pages/merchant/Dashboard'
import { MerchantProducts } from './pages/merchant/Products'
import { MerchantOrders } from './pages/merchant/Orders'
import { MerchantAnalytics } from './pages/merchant/Analytics'
import { FarmerTools } from './pages/merchant/FarmerTools'
import { MerchantProfile } from './pages/merchant/Profile'

import './index.css'

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-slate-50">
            <Navbar />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />

            {/* Customer Routes */}
            <Route
              path="/customer/products"
              element={
                <ProtectedRoute allowedRoles={['CUSTOMER']}>
                  <CustomerProducts />
                </ProtectedRoute>
              }
            />
            <Route
              path="/customer/cart"
              element={
                <ProtectedRoute allowedRoles={['CUSTOMER']}>
                  <CustomerCart />
                </ProtectedRoute>
              }
            />
            <Route
              path="/customer/orders"
              element={
                <ProtectedRoute allowedRoles={['CUSTOMER']}>
                  <CustomerOrders />
                </ProtectedRoute>
              }
            />
            <Route
              path="/customer/checkout"
              element={
                <ProtectedRoute allowedRoles={['CUSTOMER']}>
                  <CustomerCheckout />
                </ProtectedRoute>
              }
            />
            <Route
              path="/customer/profile"
              element={
                <ProtectedRoute allowedRoles={['CUSTOMER']}>
                  <CustomerProfile />
                </ProtectedRoute>
              }
            />

            {/* Merchant Routes */}
            <Route
              path="/merchant/dashboard"
              element={
                <ProtectedRoute allowedRoles={['MERCHANT']}>
                  <MerchantDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/merchant/products"
              element={
                <ProtectedRoute allowedRoles={['MERCHANT']}>
                  <MerchantProducts />
                </ProtectedRoute>
              }
            />
            <Route
              path="/merchant/orders"
              element={
                <ProtectedRoute allowedRoles={['MERCHANT']}>
                  <MerchantOrders />
                </ProtectedRoute>
              }
            />
            <Route
              path="/merchant/analytics"
              element={
                <ProtectedRoute allowedRoles={['MERCHANT']}>
                  <MerchantAnalytics />
                </ProtectedRoute>
              }
            />
            <Route
              path="/merchant/farmer-tools"
              element={
                <ProtectedRoute allowedRoles={['MERCHANT']}>
                  <FarmerTools />
                </ProtectedRoute>
              }
            />
            <Route
              path="/merchant/profile"
              element={
                <ProtectedRoute allowedRoles={['MERCHANT']}>
                  <MerchantProfile />
                </ProtectedRoute>
              }
            />

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
