import { useState } from 'react'
import type { Product, UnitType } from '../types'

interface AddToCartModalProps {
  isOpen: boolean
  onClose: () => void
  product: Product
  selectedUnit: UnitType
  onAddToCart: (product: Product, unit: UnitType, quantity: number) => void
}

export const AddToCartModal = ({ isOpen, onClose, product, selectedUnit, onAddToCart }: AddToCartModalProps) => {
  const [quantity, setQuantity] = useState(1)

  const unitPrice = product.pricePerUnit.find(p => p.unit === selectedUnit)
  const totalPrice = unitPrice ? unitPrice.price * quantity : 0

  const handleAddToCart = () => {
    onAddToCart(product, selectedUnit, quantity)
    onClose()
    // Reset state for next time
    setQuantity(1)
  }

  const incrementQuantity = () => {
    if (quantity < 99) setQuantity(quantity + 1)
  }

  const decrementQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-900">Add to Cart</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Product Info */}
        <div className="flex items-center gap-3 mb-6 p-3 bg-slate-50 rounded-lg">
          <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-emerald-50 to-emerald-100 overflow-hidden flex-shrink-0">
            <img
              src={product.imageUrl || `https://via.placeholder.com/64?text=${encodeURIComponent(product.name)}`}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">{product.name}</h3>
            <p className="text-sm text-slate-600">{selectedUnit}</p>
            <p className="text-lg font-bold text-emerald-600">₹{unitPrice?.price}/{selectedUnit}</p>
          </div>
        </div>

        {/* Quantity Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-3">
            Quantity
          </label>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 border-2 border-slate-200 rounded-lg">
              <button
                onClick={decrementQuantity}
                className="px-4 py-2 text-slate-600 hover:bg-slate-50 transition-colors font-medium"
              >
                −
              </button>
              <input
                type="number"
                min="1"
                max="99"
                value={quantity}
                onChange={(e) => {
                  const val = parseInt(e.target.value)
                  if (val >= 1 && val <= 99) {
                    setQuantity(val)
                  }
                }}
                className="w-16 text-center font-medium text-slate-900 border-0 focus:outline-none"
              />
              <button
                onClick={incrementQuantity}
                className="px-4 py-2 text-slate-600 hover:bg-slate-50 transition-colors font-medium"
              >
                +
              </button>
            </div>
            <div className="flex-1 text-right">
              <p className="text-sm text-slate-500">Total</p>
              <p className="text-xl font-bold text-emerald-600">₹{totalPrice}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 border-2 border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleAddToCart}
            className="flex-1 px-4 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}
