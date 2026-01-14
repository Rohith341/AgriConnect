import { useState, useEffect } from 'react'
import type { Product, UnitType } from '../types'
import { getStaticProductImage } from '../utils/imageUtils'

interface ProductModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
  onAddToCart: (product: Product, unit: UnitType, quantity: number) => void
}

export const ProductModal = ({ product, isOpen, onClose, onAddToCart }: ProductModalProps) => {
  const [selectedUnit, setSelectedUnit] = useState<UnitType>('1kg')
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    if (product && product.pricePerUnit.length > 0) {
      setSelectedUnit(product.pricePerUnit[0].unit)
    }
  }, [product])

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen || !product) return null

  const selectedPrice = product.pricePerUnit.find((p) => p.unit === selectedUnit)
  const maxQuantity = Math.floor(product.stock * (selectedUnit === '1kg' ? 1 : selectedUnit === '500g' ? 2 : selectedUnit === '250g' ? 4 : selectedUnit === '100g' ? 10 : 1))

  const handleAddToCart = () => {
    if (quantity > 0 && quantity <= maxQuantity) {
      onAddToCart(product, selectedUnit, quantity)
      onClose()
    }
  }

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-2 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white shadow-xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col md:grid md:grid-cols-2 gap-0">
          {/* Image Section */}
          <div className="aspect-square sm:aspect-auto md:h-full bg-gradient-to-br from-emerald-50 to-emerald-100 p-4 sm:p-8 flex items-center justify-center order-1">
            <img 
              src={product.imageUrl || getStaticProductImage(product.name, product.category)} 
              alt={product.name} 
              className="w-full h-full object-cover rounded-lg" 
            />
          </div>

          {/* Content Section */}
          <div className="p-4 sm:p-6 flex flex-col order-2">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1 min-w-0 pr-2">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 break-words">{product.name}</h2>
                {product.merchantName && (
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">by {product.merchantName}</p>
                )}
              </div>
              <button
                onClick={onClose}
                className="flex-shrink-0 text-slate-400 hover:text-slate-600 transition-colors p-1"
                aria-label="Close"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {product.description && (
              <p className="text-sm sm:text-base text-slate-600 mb-4 break-words">{product.description}</p>
            )}

            {/* Unit Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-2">Select Unit</label>
              <div className="flex flex-wrap gap-2">
                {product.pricePerUnit.map((priceUnit) => (
                  <button
                    key={priceUnit.unit}
                    onClick={() => setSelectedUnit(priceUnit.unit)}
                    className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors touch-manipulation ${
                      selectedUnit === priceUnit.unit
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 active:bg-slate-300'
                    }`}
                  >
                    {priceUnit.unit} - ₹{priceUnit.price}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-2">Quantity</label>
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="rounded-lg border-2 border-slate-300 px-3 sm:px-4 py-2 hover:bg-slate-50 active:bg-slate-100 touch-manipulation text-lg font-semibold"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <input
                  type="number"
                  min="1"
                  max={maxQuantity}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Math.min(maxQuantity, parseInt(e.target.value) || 1)))}
                  className="w-16 sm:w-20 text-center rounded-lg border-2 border-slate-300 px-2 py-2 text-sm sm:text-base focus:border-emerald-500 focus:outline-none"
                />
                <button
                  onClick={() => setQuantity(Math.min(maxQuantity, quantity + 1))}
                  className="rounded-lg border-2 border-slate-300 px-3 sm:px-4 py-2 hover:bg-slate-50 active:bg-slate-100 touch-manipulation text-lg font-semibold"
                  aria-label="Increase quantity"
                >
                  +
                </button>
                <span className="text-xs sm:text-sm text-slate-500 ml-auto">Max: {maxQuantity}</span>
              </div>
            </div>

            {/* Price Summary */}
            <div className="mb-4 p-3 sm:p-4 bg-emerald-50 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-sm sm:text-base text-slate-700 font-medium">Total Price</span>
                <span className="text-xl sm:text-2xl font-bold text-emerald-600">
                  ₹{selectedPrice ? selectedPrice.price * quantity : 0}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Stock available: {product.stock} kg
              </p>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={!product.isAvailable || quantity > maxQuantity}
              className="w-full rounded-lg bg-emerald-600 px-4 py-3 text-sm sm:text-base font-semibold text-white hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors touch-manipulation shadow-md active:scale-95"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
