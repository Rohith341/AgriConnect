import { useState, useEffect } from 'react'
import { AddProductModal } from '../../components/AddProductModal'
import type { Product } from '../../types'
import { useAuth } from '../../contexts/AuthContext'
import api from '../../utils/api'
import { getStaticProductImage } from '../../utils/imageUtils'

export const MerchantProducts = () => {
  const { token } = useAuth()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

  useEffect(() => {
    const fetchProducts = async () => {
      if (!token) {
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)
        const response = await api.get<{ success: boolean; products: Product[] }>(
          '/products'
        )

        if (response.data.success) {
          setProducts(response.data.products)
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

    fetchProducts()
  }, [token])

  const handleSaveProduct = async (productData: Partial<Product>) => {
    if (!token) return

    try {
      if (editingProduct) {
        // Update existing product
        const response = await api.put<{ success: boolean; product: Product }>(
          `/products/${editingProduct._id}`,
          productData
        )

        if (response.data.success) {
          setProducts(products.map(p => p._id === editingProduct._id ? response.data.product : p))
          setIsModalOpen(false)
          setEditingProduct(null)
        }
      } else {
        // Create new product
        const response = await api.post<{ success: boolean; product: Product }>(
          '/products',
          productData
        )

        if (response.data.success) {
          setProducts([...products, response.data.product])
          setIsModalOpen(false)
          setEditingProduct(null)
        }
      }
    } catch (err) {
      console.error('Error saving product:', err)
      alert(err instanceof Error ? err.message : 'Failed to save product')
    }
  }

  const handleDelete = async (productId: string) => {
    if (!token) return
    if (!confirm('Are you sure you want to delete this product?')) return

    try {
      await api.delete<{ success: boolean }>(`/products/${productId}`)
      setProducts(products.filter(p => p._id !== productId))
    } catch (err) {
      console.error('Error deleting product:', err)
      alert(err instanceof Error ? err.message : 'Failed to delete product')
    }
  }

  const handleUpdateStock = async (productId: string, newStock: number) => {
    if (!token) return

    try {
      const response = await api.patch<{ success: boolean; product: Product }>(
        `/products/${productId}/stock`,
        { stock: newStock }
      )

      if (response.data.success) {
        setProducts(products.map(p => p._id === productId ? response.data.product : p))
      }
    } catch (err) {
      console.error('Error updating stock:', err)
      alert(err instanceof Error ? err.message : 'Failed to update stock')
    }
  }

  const handleEdit = (product: Product) => {
    setEditingProduct(product)
    setIsModalOpen(true)
  }

  const handleAddNew = () => {
    setEditingProduct(null)
    setIsModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/30 to-slate-50">
      <div className="mx-auto max-w-7xl px-3 sm:px-4 py-4 sm:py-6 md:py-8">
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1 sm:mb-2">My Products</h1>
            <p className="text-sm sm:text-base text-slate-600">Manage your vegetable inventory</p>
          </div>
          <button
            onClick={handleAddNew}
            className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-700 shadow-md hover:shadow-lg transition-all touch-manipulation"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Product
          </button>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-12 sm:py-20">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-emerald-600 mb-4"></div>
              <p className="text-sm sm:text-base text-slate-500">Loading products...</p>
            </div>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-8 sm:p-12 md:p-16 text-center">
            <svg className="w-16 h-16 sm:w-20 sm:h-20 mx-auto text-slate-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <p className="text-base sm:text-lg font-medium text-slate-900 mb-2">No products yet</p>
            <p className="text-sm sm:text-base text-slate-600 mb-6">Start by adding your first vegetable product</p>
            <button
              onClick={handleAddNew}
              className="inline-block rounded-lg bg-emerald-600 px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-semibold text-white hover:bg-emerald-700 shadow-md hover:shadow-lg transition-all touch-manipulation"
            >
              Add Your First Product
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div
                key={product._id}
                className="group rounded-xl border-2 border-slate-200 bg-white p-4 sm:p-5 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="aspect-square w-full rounded-lg bg-gradient-to-br from-emerald-50 to-emerald-100 mb-3 sm:mb-4 overflow-hidden">
                  <img
                    src={product.imageUrl || getStaticProductImage(product.name, product.category)}
                    alt={product.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-semibold text-base sm:text-lg text-slate-900 mb-1">{product.name}</h3>
                <p className="text-xs sm:text-sm text-slate-500 mb-2">{product.category}</p>
                <div className="mb-3">
                  <p className="text-xs sm:text-sm text-slate-600">
                    Stock: <span className={`font-medium ${product.stock > 0 ? 'text-emerald-600' : 'text-red-600'}`}>{product.stock} kg</span>
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Price: <span className="font-medium text-emerald-600">₹{product.pricePerUnit[0]?.price}/{product.pricePerUnit[0]?.unit}</span>
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <button
                    onClick={() => handleEdit(product)}
                    className="flex-1 rounded-lg border-2 border-slate-300 px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:border-emerald-500 hover:text-emerald-600 hover:bg-emerald-50 transition-colors touch-manipulation"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      const newStock = prompt(`Update stock for ${product.name} (current: ${product.stock} kg):`, product.stock.toString())
                      if (newStock !== null && !isNaN(Number(newStock))) {
                        handleUpdateStock(product._id, Number(newStock))
                      }
                    }}
                    className="flex-1 rounded-lg bg-emerald-600 px-3 py-2 text-xs sm:text-sm font-medium text-white hover:bg-emerald-700 transition-colors touch-manipulation"
                  >
                    Update Stock
                  </button>
                  <button
                    onClick={() => handleDelete(product._id)}
                    className="rounded-lg bg-red-600 px-3 py-2 text-xs sm:text-sm font-medium text-white hover:bg-red-700 transition-colors touch-manipulation"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <AddProductModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingProduct(null)
        }}
        onSave={handleSaveProduct}
        product={editingProduct}
      />
    </div>
  )
}
