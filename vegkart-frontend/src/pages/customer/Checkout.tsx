import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useCart } from '../../contexts/CartContext'
import api from '../../utils/api'

declare global {
  interface Window {
    Razorpay: any
  }
}

export const CustomerCheckout = () => {
  const { token } = useAuth()
  const { items, total, clearCart } = useCart()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    paymentMethod: 'COD' as 'RAZORPAY' | 'COD',
    deliveryAddress: {
      street: '',
      city: '',
      state: '',
      pincode: '',
    },
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const deliveryFee = 30 // Backend adds this automatically
  const finalTotal = total + deliveryFee

  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true
    document.body.appendChild(script)
  }, [])

  const handleRazorpayPayment = async (orderId: string, razorpayOrderId: string) => {
    try {
      const razorpayKeyId = import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_S8StlVmjE9X7Ux'
      
      const options = {
        key: razorpayKeyId,
        order_id: razorpayOrderId,
        amount: Math.round(finalTotal * 100),
        currency: 'INR',
        name: 'AgriConnect',
        description: 'Order Payment',
        handler: async (response: any) => {
          // Payment successful, verify signature
          console.log('Payment successful response:', response)
          try {
            const verifyResponse = await api.post('/payments/razorpay/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              orderId: orderId,
            })
            
            console.log('Verification response:', verifyResponse.data)

            if (verifyResponse.data.success) {
              console.log('Payment verified successfully')
              // Show success message before redirecting
              setError('Payment successful! Redirecting to orders...')
              setTimeout(() => {
                clearCart()
                navigate('/customer/orders')
              }, 2000)
            } else {
              console.error('Payment verification failed:', verifyResponse.data)
              setError('Payment verification failed')
            }
          } catch (err: any) {
            console.error('Payment verification error:', err)
            console.error('Error response:', err.response?.data)
            setError('Payment verification failed. Please contact support.')
          }
        },
        modal: {
          ondismiss: () => {
            // User closed payment modal without completing payment
            setError('Payment cancelled. Returning to cart.')
            setTimeout(() => {
              navigate('/customer/cart')
            }, 1500)
          },
        },
        prefill: {
          name: 'Customer',
          email: 'customer@example.com',
          contact: '9999999999',
        },
        theme: {
          color: '#059669',
        },
      }

      const razorpay = new window.Razorpay(options)
      razorpay.on('payment.failed', (response: any) => {
        // Payment failed
        console.error('Payment failed:', response.error)
        setError(`Payment failed: ${response.error.description}`)
        setTimeout(() => {
          navigate('/customer/cart')
        }, 2000)
      })
      
      // Check if Razorpay is properly loaded
      if (!window.Razorpay) {
        setError('Payment gateway failed to load. Please refresh the page and try again.')
        setTimeout(() => {
          navigate('/customer/cart')
        }, 2000)
        return
      }
      
      razorpay.open()
    } catch (err) {
      console.error('Razorpay error:', err)
      setError('Failed to open payment gateway')
      setTimeout(() => {
        navigate('/customer/cart')
      }, 1500)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    if (!token) {
      setError('Please login to place an order')
      setLoading(false)
      return
    }

    try {
      // Prepare order items
      const orderItems = items.map((item) => ({
        productId: item.productId,
        unit: item.unit,
        quantity: item.quantity,
      }))

      // Create order via API
      const response = await api.post<{ success: boolean; message: string; order: any }>(
        '/orders',
        {
          items: orderItems,
          deliveryAddress: formData.deliveryAddress,
          paymentMethod: formData.paymentMethod,
        }
      )

      if (response.data.success) {
        const order = response.data.order

        // If COD, redirect to orders
        if (formData.paymentMethod === 'COD') {
          clearCart()
          navigate('/customer/orders')
        } else if (formData.paymentMethod === 'RAZORPAY') {
          // Create Razorpay order
          const razorpayResponse = await api.post<{ success: boolean; order: any }>(
            '/payments/razorpay/create-order',
            {
              amount: finalTotal,
              currency: 'INR',
              receipt: `order_${order._id}`,
              orderId: order._id,
            }
          )

          if (razorpayResponse.data.success) {
            // Open Razorpay checkout
            await handleRazorpayPayment(order._id, razorpayResponse.data.order.id)
          } else {
            setError('Failed to create payment order')
          }
        }
      } else {
        setError('Failed to place order')
      }
    } catch (err) {
      console.error('Order placement failed:', err)
      setError(err instanceof Error ? err.message : 'Failed to place order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50/30 to-slate-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-slate-600 mb-4">Your cart is empty</p>
          <button
            onClick={() => navigate('/customer/products')}
            className="rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Browse Products
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/30 to-slate-50 pb-20 lg:pb-0">
      <div className="mx-auto max-w-4xl px-3 sm:px-4 py-4 sm:py-6 md:py-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6 sm:mb-8">Checkout</h1>

        {error && (
          <div className={`mb-6 rounded-lg border p-4 text-sm ${
            error.includes('successful') 
              ? 'bg-green-50 border-green-200 text-green-700' 
              : 'bg-red-50 border-red-200 text-red-700'
          }`}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid gap-4 sm:gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <div className="rounded-xl border-2 border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-3 sm:mb-4">Delivery Address</h2>
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <label htmlFor="street" className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                    Street Address *
                  </label>
                  <input
                    id="street"
                    type="text"
                    required
                    value={formData.deliveryAddress.street}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        deliveryAddress: { ...formData.deliveryAddress, street: e.target.value },
                      })
                    }
                    className="w-full rounded-lg border-2 border-slate-200 px-3 sm:px-4 py-2 sm:py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    placeholder="House/Flat No., Building Name, Street"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-slate-700 mb-1">
                      City *
                    </label>
                    <input
                      id="city"
                      type="text"
                      required
                      value={formData.deliveryAddress.city}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          deliveryAddress: { ...formData.deliveryAddress, city: e.target.value },
                        })
                      }
                      className="w-full rounded-lg border-2 border-slate-200 px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="state" className="block text-sm font-medium text-slate-700 mb-1">
                      State *
                    </label>
                    <input
                      id="state"
                      type="text"
                      required
                      value={formData.deliveryAddress.state}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          deliveryAddress: { ...formData.deliveryAddress, state: e.target.value },
                        })
                      }
                      className="w-full rounded-lg border-2 border-slate-200 px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="pincode" className="block text-sm font-medium text-slate-700 mb-1">
                    Pincode *
                  </label>
                  <input
                    id="pincode"
                    type="text"
                    required
                    pattern="[0-9]{6}"
                    maxLength={6}
                    value={formData.deliveryAddress.pincode}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        deliveryAddress: { ...formData.deliveryAddress, pincode: e.target.value.replace(/\D/g, '') },
                      })
                    }
                    className="w-full rounded-lg border-2 border-slate-200 px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    placeholder="6 digit pincode"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-xl border-2 border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Payment Method</h2>
              <div className="space-y-3">
                <label className={`flex items-center gap-3 rounded-lg border-2 p-4 cursor-pointer transition-all ${
                  formData.paymentMethod === 'COD' 
                    ? 'border-emerald-500 bg-emerald-50' 
                    : 'border-slate-200 hover:bg-slate-50'
                }`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="COD"
                    checked={formData.paymentMethod === 'COD'}
                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value as 'COD' })}
                    className="text-emerald-600"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-slate-900">Cash on Delivery</div>
                    <div className="text-sm text-slate-600">Pay when you receive your order</div>
                  </div>
                </label>
                <label className={`flex items-center gap-3 rounded-lg border-2 p-4 cursor-pointer transition-all ${
                  formData.paymentMethod === 'RAZORPAY' 
                    ? 'border-emerald-500 bg-emerald-50' 
                    : 'border-slate-200 hover:bg-slate-50'
                }`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="RAZORPAY"
                    checked={formData.paymentMethod === 'RAZORPAY'}
                    onChange={(e) =>
                      setFormData({ ...formData, paymentMethod: e.target.value as 'RAZORPAY' })
                    }
                    className="text-emerald-600"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-slate-900">Online Payment</div>
                    <div className="text-sm text-slate-600">Pay securely with Razorpay</div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="rounded-xl border-2 border-slate-200 bg-white p-4 sm:p-6 lg:sticky lg:top-4 shadow-lg">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">Order Summary</h2>
              
              <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.unit}`} className="flex justify-between text-sm py-2 border-b border-slate-100">
                    <div>
                      <div className="font-medium text-slate-900">{item.product.name}</div>
                      <div className="text-xs text-slate-500">{item.quantity} × {item.unit}</div>
                    </div>
                    <div className="font-medium text-slate-900">₹{(item.price * item.quantity).toFixed(2)}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 mb-4 pt-4 border-t-2 border-slate-200">
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Subtotal ({items.length} items)</span>
                  <span className="font-medium">₹{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Delivery Fee</span>
                  <span className="font-medium">₹{deliveryFee.toFixed(2)}</span>
                </div>
                <div className="border-t border-slate-200 pt-3 mt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-slate-900">Total</span>
                    <span className="text-2xl font-bold text-emerald-600">₹{finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700 shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
