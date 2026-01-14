import { useState, useEffect } from 'react'
import { ProductCard } from '../../components/ProductCard'
import { ProductModal } from '../../components/ProductModal'
import type { Product } from '../../types'
import { useAuth } from '../../contexts/AuthContext'
import { useCart } from '../../contexts/CartContext'
import api from '../../utils/api'

export const CustomerProducts = () => {
  const { token } = useAuth()
  const { addToCart } = useCart()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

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

  const handleAddToCart = (product: Product, unit: string, quantity: number) => {
    addToCart(product, unit as any, quantity)
  }

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  // Get unique categories from products for filter buttons
  const categories = ['all', ...Array.from(new Set(products.map((p) => p.category)))]
  
  // Products are already filtered by API, but we can do client-side category filter if needed
  // Since API handles category filtering, we can use products directly
  const displayedProducts = products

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
        ) : displayedProducts.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-8 sm:p-12 md:p-16 text-center">
            <svg className="w-12 h-12 sm:w-16 sm:h-16 mx-auto text-slate-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-base sm:text-lg font-medium text-slate-900 mb-2">No products found</p>
            <p className="text-sm sm:text-base text-slate-600">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {displayedProducts.map((product) => (
              <div
                key={product._id}
                onClick={() => handleProductClick(product)}
                className="cursor-pointer transform transition-transform hover:scale-105 active:scale-95 touch-manipulation"
              >
                <ProductCard
                  product={product}
                  onAddToCart={handleAddToCart}
                  showMerchantName={true}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddToCart={handleAddToCart}
      />
    </div>
  )
}
