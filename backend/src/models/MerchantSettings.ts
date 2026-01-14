import mongoose, { Document, Schema } from 'mongoose'

export interface IMerchantSettings extends Document {
  merchantId: mongoose.Types.ObjectId
  isShopOpen: boolean
  createdAt: Date
  updatedAt: Date
}

const MerchantSettingsSchema = new Schema<IMerchantSettings>(
  {
    merchantId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isShopOpen: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
)

MerchantSettingsSchema.index({ merchantId: 1 })

export const MerchantSettings = mongoose.model<IMerchantSettings>('MerchantSettings', MerchantSettingsSchema)
