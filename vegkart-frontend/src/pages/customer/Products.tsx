import { useState, useEffect } from 'react'
import type { Product, UnitType } from '../../types'
import { useCart } from '../../contexts/CartContext'
import { AddToCartModal } from '../../components/AddToCartModal'
import api from '../../utils/api'

export const CustomerProducts = () => {
  const { addToCart } = useCart()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [addingToCart, setAddingToCart] = useState<string | null>(null)
  const [modalState, setModalState] = useState<{
    isOpen: boolean
    product: Product | null
    selectedUnit: UnitType | null
  }>({
    isOpen: false,
    product: null,
    selectedUnit: null
  })

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        setError(null)
        const params = new URLSearchParams()
        if (selectedCategory !== 'all') {
          params.append('category', selectedCategory)
        }
        if (searchQuery) {
          params.append('search', searchQuery)
        }
        params.append('isAvailable', 'true')

        const response = await api.get<{ success: boolean; products: Product[] }>(
          `/products?${params.toString()}`
        )

        if (response.data.success) {
          // Transform backend format to frontend format
          const transformedProducts = response.data.products.map((p: any) => ({
            ...p,
            merchantId: typeof p.merchantId === 'object' ? p.merchantId._id || p.merchantId : p.merchantId,
            merchantName: p.merchantName || (typeof p.merchantId === 'object' ? p.merchantId?.name : undefined) || 'Unknown',
          }))
          setProducts(transformedProducts)
        } else {
          setError('Failed to load products')
        }
      } catch (err) {
        console.error('Error fetching products:', err)
        setError(err instanceof Error ? err.message : 'Failed to load products')
      } finally {
        setLoading(false)
      }
    }

    const timer = setTimeout(() => {
      fetchProducts()
    }, searchQuery ? 500 : 0) // Debounce search

    return () => clearTimeout(timer)
  }, [selectedCategory, searchQuery])

  const openAddToCartModal = (product: Product, unit: UnitType) => {
    setModalState({
      isOpen: true,
      product,
      selectedUnit: unit
    })
  }

  const closeModal = () => {
    setModalState({
      isOpen: false,
      product: null,
      selectedUnit: null
    })
  }

  const handleModalAddToCart = (product: Product, unit: UnitType, quantity: number) => {
    const cartKey = `${product._id}-${unit}`
    setAddingToCart(cartKey)
    
    addToCart(product, unit, quantity)
    
    // Reset the loading state after a short delay
    setTimeout(() => {
      setAddingToCart(null)
    }, 500)
  }

  // Get unique categories from products for filter buttons
  const categories = ['all', ...Array.from(new Set(products.map((p) => p.category)))]

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/30 to-slate-50">
      <div className="mx-auto max-w-7xl px-3 sm:px-4 py-4 sm:py-6 md:py-8">
        {/* Header Section */}
        <div className="mb-6 sm:mb-8 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2 sm:mb-3">Browse Fresh Vegetables</h1>
          <p className="text-sm sm:text-base md:text-lg text-slate-600">Direct from local farmers to your table</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 sm:mb-8 flex flex-col gap-3 sm:gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex-1 relative w-full">
            <svg
              className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search vegetables..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border-2 border-slate-200 pl-10 sm:pl-12 pr-3 sm:pr-4 py-2.5 sm:py-3 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-white"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-3 sm:mx-0 px-3 sm:px-0">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`whitespace-nowrap rounded-full px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium transition-all touch-manipulation ${
                  selectedCategory === category
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200'
                    : 'bg-white text-slate-700 hover:bg-slate-100 active:bg-slate-200 border-2 border-slate-200'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Products Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12 sm:py-20">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-emerald-600 mb-4"></div>
              <p className="text-sm sm:text-base text-slate-500">Loading fresh produce...</p>
            </div>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-8 sm:p-12 md:p-16 text-center">
            <svg className="w-12 h-12 sm:w-16 sm:h-16 mx-auto text-slate-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-base sm:text-lg font-medium text-slate-900 mb-2">No products found</p>
            <p className="text-sm sm:text-base text-slate-600">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="grid gap-3 sm:gap-4 md:gap-6 grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-slate-100 hover:border-emerald-200"
              >
                {/* Product Image */}
                <div className="aspect-square w-full bg-gradient-to-br from-emerald-50 to-emerald-100 overflow-hidden relative">
                  <img
                    src={product.imageUrl || `https://via.placeholder.com/300?text=${encodeURIComponent(product.name)}`}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  {product.stock === 0 && (
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">Out of Stock</span>
                    </div>
                  )}
                  {product.stock > 0 && product.stock <= 5 && (
                    <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-bold">
                      Only {product.stock} left
                    </div>
                  )}
                </div>

                {/* Product Details */}
                <div className="p-3 sm:p-4">
                  {/* Merchant Name */}
                  <p className="text-xs text-slate-500 mb-1 truncate">{product.merchantName}</p>

                  {/* Product Name */}
                  <h3 className="font-semibold text-sm sm:text-base text-slate-900 mb-1 line-clamp-2">{product.name}</h3>

                  {/* Category Badge */}
                  <div className="mb-2">
                    <span className="inline-block bg-emerald-50 text-emerald-700 text-xs px-2 py-1 rounded-full font-medium">
                      {product.category}
                    </span>
                  </div>

                  {/* Price & Stock */}
                  <div className="mb-3">
                    <div className="flex items-baseline gap-1 mb-1">
                      <span className="text-lg sm:text-xl font-bold text-emerald-600">₹{product.pricePerUnit[0]?.price}</span>
                      <span className="text-xs text-slate-500">/{product.pricePerUnit[0]?.unit}</span>
                    </div>
                    <p className={`text-xs font-medium ${
                      product.stock > 10 ? 'text-emerald-600' : product.stock > 5 ? 'text-yellow-600' : product.stock > 0 ? 'text-orange-600' : 'text-red-600'
                    }`}>
                      {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                    </p>
                  </div>

                  {/* Add to Cart Buttons */}
                  <div className="space-y-1.5">
                    {product.pricePerUnit.slice(0, 2).map((priceOption) => {
                      const cartKey = `${product._id}-${priceOption.unit}`
                      const isAdding = addingToCart === cartKey
                      
                      return (
                        <button
                          key={priceOption.unit}
                          onClick={() => openAddToCartModal(product, priceOption.unit)}
                          disabled={product.stock === 0 || isAdding}
                          className={`w-full rounded-lg py-1.5 sm:py-2 text-xs sm:text-sm font-medium transition-all transform hover:scale-105 active:scale-95 ${
                            product.stock === 0 || isAdding
                              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                              : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm hover:shadow-md'
                          }`}
                        >
                          {isAdding ? (
                            <span className="flex items-center justify-center gap-1">
                              <svg className="animate-spin h-3 w-3" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              Adding...
                            </span>
                          ) : (
                            `Add ${priceOption.unit} - ₹${priceOption.price}`
                          )}
                        </button>
                      )
                    })}
                    {product.pricePerUnit.length > 2 && (
                      <button
                        disabled={product.stock === 0}
                        className={`w-full rounded-lg py-1.5 text-xs font-medium border-2 transition-all ${
                          product.stock === 0
                            ? 'border-gray-200 text-gray-400 cursor-not-allowed'
                            : 'border-emerald-200 text-emerald-700 hover:bg-emerald-50'
                        }`}
                      >
                        +{product.pricePerUnit.length - 2} more options
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add to Cart Modal */}
      {modalState.product && modalState.selectedUnit && (
        <AddToCartModal
          isOpen={modalState.isOpen}
          onClose={closeModal}
          product={modalState.product}
          selectedUnit={modalState.selectedUnit}
          onAddToCart={handleModalAddToCart}
        />
      )}
    </div>
  )
}
