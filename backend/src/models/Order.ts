import mongoose, { Document, Schema } from 'mongoose'

export type OrderStatus = 'PLACED' | 'ACCEPTED' | 'PACKED' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED'
export type PaymentMethod = 'RAZORPAY' | 'COD'
export type PaymentStatus = 'PENDING' | 'PAID' | 'FAILED'

export interface IOrderItem {
  productId: mongoose.Types.ObjectId
  productName: string
  unit: string
  quantity: number
  price: number
  quality: 'STANDARD'
}

export interface IDeliveryAddress {
  street: string
  city: string
  state: string
  pincode: string
}

export interface IOrder extends Document {
  customerId: mongoose.Types.ObjectId
  merchantId: mongoose.Types.ObjectId
  items: IOrderItem[]
  totalAmount: number
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
  status: OrderStatus
  deliveryAddress?: IDeliveryAddress
  razorpayOrderId?: string
  razorpayPaymentId?: string
  createdAt: Date
  updatedAt: Date
}

const OrderItemSchema = new Schema<IOrderItem>(
  {
    productId: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    productName: {
      type: String,
      required: true,
    },
    unit: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    quality: {
      type: String,
      enum: ['STANDARD'],
      default: 'STANDARD',
    },
  },
  { _id: false }
)

const DeliveryAddressSchema = new Schema<IDeliveryAddress>(
  {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
  },
  { _id: false }
)

const OrderSchema = new Schema<IOrder>(
  {
    customerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    merchantId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    items: {
      type: [OrderItemSchema],
      required: true,
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    paymentMethod: {
      type: String,
      enum: ['RAZORPAY', 'COD'],
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ['PENDING', 'PAID', 'FAILED'],
      default: 'PENDING',
    },
    status: {
      type: String,
      enum: ['PLACED', 'ACCEPTED', 'PACKED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'],
      default: 'PLACED',
    },
    deliveryAddress: {
      type: DeliveryAddressSchema,
    },
    razorpayOrderId: {
      type: String,
    },
    razorpayPaymentId: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
)

// Indexes
OrderSchema.index({ customerId: 1 })
OrderSchema.index({ merchantId: 1 })
OrderSchema.index({ status: 1 })
OrderSchema.index({ createdAt: -1 })

export const Order = mongoose.model<IOrder>('Order', OrderSchema)
