import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { CartItem, Product, UnitType } from '../types'

interface CartContextType {
  items: CartItem[]
  addToCart: (product: Product, unit: UnitType, quantity: number) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  total: number
  itemCount: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}

interface CartProviderProps {
  children: ReactNode
}

export const CartProvider = ({ children }: CartProviderProps) => {
  const [items, setItems] = useState<CartItem[]>([])

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('vegkart_cart')
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart))
      } catch (error) {
        console.error('Failed to load cart from localStorage', error)
      }
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('vegkart_cart', JSON.stringify(items))
  }, [items])

  const addToCart = (product: Product, unit: UnitType, quantity: number) => {
    const unitPrice = product.pricePerUnit.find((p) => p.unit === unit)
    if (!unitPrice) {
      throw new Error(`Price not found for unit ${unit}`)
    }

    setItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.productId === product._id && item.unit === unit
      )

      if (existingItem) {
        return prevItems.map((item) =>
          item.productId === product._id && item.unit === unit
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }

      return [
        ...prevItems,
        {
          productId: product._id,
          product,
          unit,
          quantity,
          price: unitPrice.price,
          quality: 'STANDARD',
        },
      ]
    })
  }

  const removeFromCart = (productId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.productId !== productId))
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      )
    )
  }

  const clearCart = () => {
    setItems([])
  }

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
