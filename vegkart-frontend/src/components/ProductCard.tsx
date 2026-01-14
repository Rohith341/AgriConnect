import type { Product } from '../types'
import { getStaticProductImage } from '../utils/imageUtils'

interface ProductCardProps {
  product: Product
  onAddToCart?: (product: Product, unit: string, quantity: number) => void
  showMerchantName?: boolean
}

export const ProductCard = ({ product, onAddToCart, showMerchantName = false }: ProductCardProps) => {
  const defaultUnit = product.pricePerUnit[0]?.unit || '1kg'
  const defaultPrice = product.pricePerUnit[0]?.price || 0
  const productImage = product.imageUrl || getStaticProductImage(product.name, product.category)

  return (
    <div className="group relative rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-sm transition-all hover:shadow-md hover:border-emerald-300">
      {!product.isAvailable && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl sm:rounded-2xl bg-white/80 backdrop-blur-sm">
          <span className="rounded-full bg-slate-500 px-2 sm:px-3 py-1 text-[10px] sm:text-xs font-semibold text-white">
            Out of Stock
          </span>
        </div>
      )}

      <div className="aspect-square w-full overflow-hidden rounded-lg sm:rounded-xl bg-slate-100 mb-2 sm:mb-3">
        <img
          src={productImage}
          alt={product.name}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
          loading="lazy"
        />
      </div>

      <div className="space-y-1.5 sm:space-y-2">
        <div>
          <h3 className="text-sm sm:text-base font-semibold text-slate-900 line-clamp-1">{product.name}</h3>
          {showMerchantName && product.merchantName && (
            <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5">by {product.merchantName}</p>
          )}
          {product.description && (
            <p className="mt-1 text-[10px] sm:text-xs text-slate-600 line-clamp-2">{product.description}</p>
          )}
        </div>

        <div className="flex items-center justify-between flex-wrap gap-1">
          <div>
            <div className="text-base sm:text-lg font-bold text-emerald-600">₹{defaultPrice}</div>
            <div className="text-[10px] sm:text-xs text-slate-500">per {defaultUnit}</div>
          </div>
          {product.stock > 0 && (
            <div className="text-[10px] sm:text-xs text-slate-500">
              Stock: <span className="font-medium">{product.stock} kg</span>
            </div>
          )}
        </div>

        {onAddToCart && product.isAvailable && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              onAddToCart(product, defaultUnit, 1)
            }}
            className="w-full rounded-lg bg-emerald-600 px-3 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-emerald-700 active:bg-emerald-800 touch-manipulation"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  )
}
