import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import { User } from '../src/models/User'

const sampleUsers = [
  {
    name: 'John Farmer',
    email: 'john@farmer.com',
    password: 'password123',
    role: 'MERCHANT',
    phone: '+1234567890',
    address: '123 Farm Road, Countryside'
  },
  {
    name: 'Jane Customer',
    email: 'jane@customer.com',
    password: 'password123',
    role: 'CUSTOMER',
    phone: '+0987654321',
    address: '456 City Street, Urban Area'
  }
]

async function seedUsers() {
  try {
    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/agrikart'
    await mongoose.connect(mongoUri)
    console.log('Connected to MongoDB')

    // Clear existing users (optional - comment out if you want to keep existing users)
    // await User.deleteMany({})
    // console.log('Cleared existing users')

    for (const userData of sampleUsers) {
      // Check if user already exists
      const existingUser = await User.findOne({ email: userData.email })
      if (existingUser) {
        console.log(`User ${userData.email} already exists, skipping...`)
        continue
      }

      // Hash password
      const saltRounds = 12
      const hashedPassword = await bcrypt.hash(userData.password, saltRounds)

      // Create user
      const user = new User({
        ...userData,
        password: hashedPassword
      })

      await user.save()
      console.log(`Created user: ${userData.email} (${userData.role})`)
    }

    console.log('User seeding completed successfully!')
  } catch (error) {
    console.error('Error seeding users:', error)
  } finally {
    await mongoose.disconnect()
  }
}

// Run the seed function
seedUsers()
