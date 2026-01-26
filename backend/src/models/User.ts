import mongoose, { Document, Schema } from 'mongoose'
import bcrypt from 'bcryptjs'

export interface IUser extends Document {
  email: string
  password: string
  name: string
  role: 'CUSTOMER' | 'MERCHANT' | 'ADMIN'
  phone?: string
  isActive: boolean
  isVerified: boolean
  resetPasswordToken?: string
  resetPasswordExpire?: Date
  createdAt: Date
  updatedAt: Date
  comparePassword(candidatePassword: string): Promise<boolean>
}

const UserSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false, // Don't return password by default
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      enum: ['CUSTOMER', 'MERCHANT', 'ADMIN'],
      required: true,
      default: 'CUSTOMER',
    },
    phone: {
      type: String,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    resetPasswordToken: {
      type: String,
      select: false, // Don't return token by default
    },
    resetPasswordExpire: {
      type: Date,
      select: false, // Don't return expiry by default
    },
  },
  {
    timestamps: true,
  }
)

// Hash password before saving
// Removed pre-save hook - password hashing is done manually in controller
// UserSchema.pre<IUser>('save', async function (next) {
//   if (!this.isModified('password')) {
//     return next()
//   }
//   try {
//     const salt = await bcrypt.genSalt(10)
//     this.password = await bcrypt.hash(this.password, salt)
//     next()
//   } catch (error: any) {
//     next(error)
//   }
// })

// Method to compare password
UserSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password)
}

// Index for faster queries
// Note: email index is already created by unique: true, so we don't need to add it again
UserSchema.index({ role: 1 })

export const User = mongoose.model<IUser>('User', UserSchema)
