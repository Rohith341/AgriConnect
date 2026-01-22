import { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import api from '../utils/api'

export const Signup = () => {
  const [searchParams] = useSearchParams()
  const roleParam = searchParams.get('role') as 'customer' | 'merchant' | null
  const navigate = useNavigate()
  const { register } = useAuth()

  const [step, setStep] = useState<'phone' | 'otp' | 'details'>('phone') // Multi-step signup
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    role: roleParam || 'customer' as 'customer' | 'merchant',
  })
  const [otp, setOtp] = useState('')
  const [tempToken, setTempToken] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [otpResendTimer, setOtpResendTimer] = useState(0)
  const [testOtpDisplay, setTestOtpDisplay] = useState('')

  // Timer countdown effect
  useEffect(() => {
    if (otpResendTimer <= 0) return
    const interval = setInterval(() => {
      setOtpResendTimer((prev) => prev - 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [otpResendTimer])

  // Handle phone submission and OTP request
  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setTestOtpDisplay('')

    if (!formData.phone) {
      setError('Phone number is required')
      return
    }

    // Validate phone format (10 digits) - extract only digits
    const cleanPhone = formData.phone.replace(/[^\d]/g, '')
    if (!/^[0-9]{10}$/.test(cleanPhone)) {
      setError('Please enter a valid 10-digit phone number')
      return
    }

    setLoading(true)

    try {
      const response = await api.post('/auth/send-otp', {
        phone: cleanPhone,
        email: formData.email || `user${Date.now()}@temp.com`, // Temporary email for OTP verification
      })

      if (response.data.success) {
        setStep('otp')
        setOtpResendTimer(60)
        setTestOtpDisplay(response.data.testOtp || '') // Show test OTP in dev mode
        setError('')
      } else {
        setError(response.data.message || 'Failed to send OTP')
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to send OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Handle OTP verification
  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!otp || otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP')
      return
    }

    setLoading(true)

    try {
      const cleanPhone = formData.phone.replace(/[^\d]/g, '')
      const response = await api.post('/auth/verify-otp', {
        phone: cleanPhone,
        otp,
      })

      if (response.data.success) {
        setTempToken(response.data.tempToken)
        setStep('details')
        setError('')
      } else {
        setError(response.data.message || 'Invalid OTP')
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'OTP verification failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Handle resend OTP
  const handleResendOtp = async () => {
    setLoading(true)
    setError('')
    setTestOtpDisplay('')

    try {
      const cleanPhone = formData.phone.replace(/[^\d]/g, '')
      const response = await api.post('/auth/resend-otp', {
        phone: cleanPhone,
      })

      if (response.data.success) {
        setOtp('')
        setOtpResendTimer(60)
        setTestOtpDisplay(response.data.testOtp || '') // Show test OTP
      } else {
        setError(response.data.message || 'Failed to resend OTP')
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to resend OTP')
    } finally {
      setLoading(false)
    }
  }

  // Handle final signup with details
  const handleDetailsSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    if (!formData.email) {
      setError('Email is required')
      return
    }

    if (!formData.name) {
      setError('Name is required')
      return
    }

    setLoading(true)

    try {
      await register(
        formData.email,
        formData.password,
        formData.name,
        formData.role.toUpperCase() as 'CUSTOMER' | 'MERCHANT',
        formData.phone,
        tempToken
      )
      // Redirect based on role
      if (formData.role === 'customer') {
        navigate('/customer/products')
      } else {
        navigate('/merchant/dashboard')
      }
    } catch (err: any) {
      setError(err instanceof Error ? err.message : 'Failed to create account. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-slate-50 flex items-center justify-center px-4 sm:px-6 py-8">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
          {/* Role Selection */}
          <div className="mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Create Account</h1>
            <div className="flex gap-3">
              <button
                onClick={() => setFormData({ ...formData, role: 'customer' })}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                  formData.role === 'customer'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Customer
              </button>
              <button
                onClick={() => setFormData({ ...formData, role: 'merchant' })}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                  formData.role === 'merchant'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Merchant
              </button>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Step 1: Phone Verification */}
          {step === 'phone' && (
            <form onSubmit={handlePhoneSubmit} className="space-y-4">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">
                  Phone Number
                </label>
                <div className="flex items-center rounded-lg border border-slate-300 px-4 py-2.5 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20">
                  <span className="text-sm font-medium text-slate-600 mr-2">+91</span>
                  <input
                    id="phone"
                    type="tel"
                    required
                    maxLength={10}
                    value={formData.phone}
                    onChange={(e) => {
                      // Only allow digits, max 10 digits
                      const digits = e.target.value.replace(/[^\d]/g, '').slice(0, 10)
                      setFormData({ ...formData, phone: digits })
                    }}
                    className="flex-1 text-sm focus:outline-none bg-transparent"
                    placeholder="Enter 10-digit number"
                  />
                </div>
                <p className="mt-1 text-xs text-slate-500">📱 We'll send OTP to +91 {formData.phone || '_ _ _ _ _ _ _ _ _ _'}</p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Sending OTP...' : 'Send OTP'}
              </button>
            </form>
          )}

          {/* Step 2: OTP Verification */}
          {step === 'otp' && (
            <form onSubmit={handleOtpSubmit} className="space-y-4">
              <div>
                <label htmlFor="otp" className="block text-sm font-medium text-slate-700 mb-1">
                  Enter OTP
                </label>
                <input
                  id="otp"
                  type="text"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/[^\d]/g, ''))}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-center text-2xl font-bold tracking-widest focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  placeholder="000000"
                />
                <p className="mt-1 text-xs text-slate-500">🔐 OTP sent to +91-{formData.phone.slice(0, 5)}-{formData.phone.slice(5)}</p>
              </div>

              {testOtpDisplay && (
                <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-center">
                  <p className="text-xs text-blue-600 mb-1">📌 Testing Mode - Your OTP:</p>
                  <p className="text-lg font-bold text-blue-700 tracking-wider">{testOtpDisplay}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Verifying...' : 'Verify OTP'}
              </button>

              <button
                type="button"
                onClick={handleResendOtp}
                disabled={otpResendTimer > 0 || loading}
                className="w-full text-sm text-emerald-600 hover:text-emerald-700 disabled:text-slate-400 font-medium"
              >
                {otpResendTimer > 0 ? `Resend in ${otpResendTimer}s` : 'Resend OTP'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setStep('phone')
                  setOtp('')
                  setError('')
                  setTestOtpDisplay('')
                }}
                className="w-full text-sm text-slate-600 hover:text-slate-700 font-medium"
              >
                Change Phone Number
              </button>
            </form>
          )}

          {/* Step 3: Account Details */}
          {step === 'details' && (
            <form onSubmit={handleDetailsSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  placeholder="••••••••"
                />
                <p className="mt-1 text-xs text-slate-500">Must be at least 6 characters</p>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 mb-1">
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Creating account...' : 'Create account'}
              </button>
            </form>
          )}

          <div className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{' '}
            <Link
              to={`/login?role=${formData.role}`}
              className="font-medium text-emerald-600 hover:text-emerald-700"
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
