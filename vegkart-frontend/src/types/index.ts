// User and Auth Types
export type UserRole = 'CUSTOMER' | 'MERCHANT' | 'ADMIN'

export interface User {
  _id: string
  email: string
  name: string
  role: UserRole
  phone?: string
  createdAt: string
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
}

// Product Types
export type UnitType = '100g' | '250g' | '500g' | '1kg' | 'custom'
export type QualityType = 'PREMIUM' | 'STANDARD' | 'ECONOMY'

export interface Product {
  _id: string
  name: string
  description?: string
  category: string
  imageUrl?: string
  merchantId: string
  merchantName?: string
  pricePerUnit: {
    unit: UnitType
    price: number
  }[]
  stock: number // in kg
  isAvailable: boolean
  createdAt: string
  updatedAt: string
}

// Cart Types
export interface CartItem {
  productId: string
  product: Product
  unit: UnitType
  quantity: number
  price: number
  quality: 'STANDARD' // Always standard now
}

export interface Cart {
  items: CartItem[]
  total: number
}

// Order Types
export type OrderStatus = 'PLACED' | 'ACCEPTED' | 'PACKED' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED'

export interface Order {
  _id: string
  customerId: string
  customerName?: string
  merchantId: string
  merchantName?: string
  items: {
    productId: string
    productName: string
    unit: UnitType
    quantity: number
    price: number
    quality: 'STANDARD'
  }[]
  totalAmount: number
  paymentMethod: 'RAZORPAY' | 'COD'
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED'
  status: OrderStatus
  deliveryAddress?: {
    street: string
    city: string
    state: string
    pincode: string
  }
  createdAt: string
  updatedAt: string
}

// Farmer Tools Types
export interface CropPlan {
  _id: string
  merchantId: string
  cropName: string
  sowingDate: string
  expectedHarvestDate?: string
  costs: {
    seeds: number
    fertilizer: number
    labor: number
    water: number
    other?: number
  }
  expectedYield: number // in kg
  createdAt: string
  updatedAt: string
}

export interface CostAnalysis {
  totalCost: number
  costPerKg: number
  breakEvenPrice: number
  expectedRevenue: number
  expectedProfit: number
  profitMargin: number
}
