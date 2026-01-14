import mongoose, { Document, Schema } from 'mongoose'

export type UnitType = '100g' | '250g' | '500g' | '1kg' | 'custom'

export interface IPricePerUnit {
  unit: UnitType
  price: number
}

export interface IProduct extends Document {
  name: string
  description?: string
  category: string
  imageUrl?: string
  merchantId: mongoose.Types.ObjectId
  pricePerUnit: IPricePerUnit[]
  stock: number // in kg
  isAvailable: boolean
  createdAt: Date
  updatedAt: Date
}

const PricePerUnitSchema = new Schema<IPricePerUnit>(
  {
    unit: {
      type: String,
      enum: ['100g', '250g', '500g', '1kg', 'custom'],
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false }
)

const ProductSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    imageUrl: {
      type: String,
    },
    merchantId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    pricePerUnit: {
      type: [PricePerUnitSchema],
      required: true,
      validate: {
        validator: (arr: IPricePerUnit[]) => arr.length > 0,
        message: 'At least one price per unit is required',
      },
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
)

// Indexes for faster queries
ProductSchema.index({ merchantId: 1 })
ProductSchema.index({ category: 1 })
ProductSchema.index({ isAvailable: 1 })
ProductSchema.index({ name: 'text', description: 'text' }) // Text search

export const Product = mongoose.model<IProduct>('Product', ProductSchema)
