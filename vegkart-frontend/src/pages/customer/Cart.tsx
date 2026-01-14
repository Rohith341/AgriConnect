import { Link } from 'react-router-dom'
import { useCart } from '../../contexts/CartContext'
import { getStaticProductImage } from '../../utils/imageUtils'

export const CustomerCart = () => {
  const { items, updateQuantity, removeFromCart, total, itemCount } = useCart()

  const deliveryFee = 50
  const finalTotal = total + deliveryFee

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/30 to-slate-50">
      <div className="mx-auto max-w-7xl px-3 sm:px-4 py-4 sm:py-6 md:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1 sm:mb-2">Shopping Cart</h1>
          <p className="text-sm sm:text-base text-slate-600">
            {itemCount > 0 ? `${itemCount} item${itemCount > 1 ? 's' : ''} in your cart` : 'Your cart is empty'}
          </p>
        </div>

        {items.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-16 text-center">
            <svg className="w-20 h-20 mx-auto text-slate-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <p className="text-lg font-medium text-slate-900 mb-2">Your cart is empty</p>
            <p className="text-slate-600 mb-6">Start adding fresh vegetables to your cart!</p>
            <Link
              to="/customer/products"
              className="inline-block rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700 shadow-md hover:shadow-lg transition-all"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.unit}`}
                  className="rounded-xl border-2 border-slate-200 bg-white p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="h-24 w-24 rounded-lg bg-gradient-to-br from-emerald-50 to-emerald-100 flex-shrink-0 overflow-hidden">
                    <img
                      src={item.product.imageUrl || getStaticProductImage(item.product.name, item.product.category)}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-slate-900 text-lg mb-1">{item.product.name}</h3>
                    {item.product.merchantName && (
                      <p className="text-xs text-slate-500 mb-2">by {item.product.merchantName}</p>
                    )}
                    <p className="text-sm text-slate-600 mb-2">
                      {item.unit} × {item.quantity}
                    </p>
                    <p className="text-lg font-bold text-emerald-600">₹{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 border-2 border-slate-200 rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="px-3 py-2 text-slate-600 hover:bg-slate-50 transition-colors"
                      >
                        −
                      </button>
                      <span className="w-12 text-center font-medium text-slate-900">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="px-3 py-2 text-slate-600 hover:bg-slate-50 transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                      title="Remove item"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="rounded-xl border-2 border-slate-200 bg-white p-6 sticky top-4 shadow-lg">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h2>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm text-slate-600">
                    <span>Subtotal ({itemCount} items)</span>
                    <span className="font-medium">₹{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-600">
                    <span>Delivery Fee</span>
                    <span className="font-medium">₹{deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="border-t-2 border-slate-200 pt-3 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-slate-900">Total</span>
                      <span className="text-2xl font-bold text-emerald-600">₹{finalTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                <Link
                  to="/customer/checkout"
                  className="block w-full rounded-lg bg-emerald-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-emerald-700 shadow-md hover:shadow-lg transition-all"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  to="/customer/products"
                  className="block w-full mt-3 text-center text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
