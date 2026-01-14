import { useState, useEffect } from 'react'
import type { Product, UnitType } from '../types'

interface AddProductModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (productData: Partial<Product>) => Promise<void>
  product?: Product | null
}

export const AddProductModal = ({ isOpen, onClose, onSave, product }: AddProductModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    stock: 0,
    isAvailable: true,
    pricePerUnit: [{ unit: '1kg' as UnitType, price: 0 }],
    imageUrl: '',
  })
  const [loading, setLoading] = useState(false)
  const [newUnit, setNewUnit] = useState<UnitType>('1kg')
  const [newPrice, setNewPrice] = useState(0)

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description || '',
        category: product.category,
        stock: product.stock,
        isAvailable: product.isAvailable,
        pricePerUnit: product.pricePerUnit,
        imageUrl: product.imageUrl || '',
      })
    } else {
      setFormData({
        name: '',
        description: '',
        category: '',
        stock: 0,
        isAvailable: true,
        pricePerUnit: [{ unit: '1kg' as UnitType, price: 0 }],
        imageUrl: '',
      })
    }
  }, [product, isOpen])

  const handleAddPriceUnit = () => {
    if (newPrice > 0 && !formData.pricePerUnit.find((p) => p.unit === newUnit)) {
      setFormData({
        ...formData,
        pricePerUnit: [...formData.pricePerUnit, { unit: newUnit, price: newPrice }],
      })
      setNewPrice(0)
    }
  }

  const handleRemovePriceUnit = (unit: UnitType) => {
    if (formData.pricePerUnit.length > 1) {
      setFormData({
        ...formData,
        pricePerUnit: formData.pricePerUnit.filter((p) => p.unit !== unit),
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await onSave(formData)
      onClose()
    } catch (error) {
      console.error('Error saving product:', error)
    } finally {
      setLoading(false)
    }
  }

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

  if (!isOpen) return null

  return (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-2 sm:p-4 overflow-y-auto" 
      onClick={onClose}
      style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
    >
      <div
        className="w-full max-w-2xl rounded-xl sm:rounded-2xl bg-white shadow-xl max-h-[95vh] overflow-y-auto my-auto relative z-[10000]"
        onClick={(e) => e.stopPropagation()}
        style={{ backgroundColor: 'white' }}
      >
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900">
              {product ? 'Edit Product' : 'Add New Product'}
            </h2>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 transition-colors p-1 touch-manipulation"
              aria-label="Close"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">Product Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-lg border-2 border-slate-200 px-3 sm:px-4 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                placeholder="e.g., Fresh Tomatoes"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                rows={3}
                placeholder="Describe your product..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Category *</label>
              <input
                type="text"
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                placeholder="e.g., Vegetables, Leafy Greens"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Product Image</label>
              <div className="mt-1 flex items-center gap-4">
                <div className="flex-1">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) {
                        // TODO: Upload to S3 and get URL
                        // For now, create a local preview URL
                        const reader = new FileReader()
                        reader.onloadend = () => {
                          setFormData({ ...formData, imageUrl: reader.result as string })
                        }
                        reader.readAsDataURL(file)
                      }
                    }}
                    className="w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
                  />
                </div>
                {formData.imageUrl && (
                  <div className="w-20 h-20 rounded-lg overflow-hidden border-2 border-slate-200">
                    <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-500">Upload a product image (JPG, PNG) - Optional. Static placeholder will be used if not provided.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Stock (in kg) *</label>
              <input
                type="number"
                required
                min="0"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: parseFloat(e.target.value) || 0 })}
                className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Price per Unit *</label>
              <div className="space-y-2 mb-2">
                {formData.pricePerUnit.map((priceUnit) => (
                  <div key={priceUnit.unit} className="flex items-center gap-2">
                    <span className="w-20 text-sm font-medium text-slate-700">{priceUnit.unit}</span>
                    <span className="text-slate-500">₹</span>
                    <input
                      type="number"
                      min="0"
                      value={priceUnit.price}
                      onChange={(e) => {
                        const newPrices = formData.pricePerUnit.map((p) =>
                          p.unit === priceUnit.unit
                            ? { ...p, price: parseFloat(e.target.value) || 0 }
                            : p
                        )
                        setFormData({ ...formData, pricePerUnit: newPrices })
                      }}
                      className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                    />
                    {formData.pricePerUnit.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemovePriceUnit(priceUnit.unit)}
                        className="text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <select
                  value={newUnit}
                  onChange={(e) => setNewUnit(e.target.value as UnitType)}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value="100g">100g</option>
                  <option value="250g">250g</option>
                  <option value="500g">500g</option>
                  <option value="1kg">1kg</option>
                </select>
                <input
                  type="number"
                  min="0"
                  value={newPrice}
                  onChange={(e) => setNewPrice(parseFloat(e.target.value) || 0)}
                  placeholder="Price"
                  className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={handleAddPriceUnit}
                  className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
                >
                  Add Unit
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="isAvailable"
                checked={formData.isAvailable}
                onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
                className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
              />
              <label htmlFor="isAvailable" className="text-sm text-slate-700">
                Product is available for sale
              </label>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
              >
                {loading ? 'Saving...' : product ? 'Update Product' : 'Add Product'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
