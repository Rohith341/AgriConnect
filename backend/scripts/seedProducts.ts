import mongoose from 'mongoose'
import { Product } from '../src/models/Product'
import { User } from '../src/models/User'

const sampleProducts = [
  {
    name: 'Fresh Tomatoes',
    description: 'Ripe and juicy tomatoes, perfect for salads and cooking',
    category: 'vegetables',
    pricePerUnit: [
      { unit: '250g', price: 20 },
      { unit: '500g', price: 35 },
      { unit: '1kg', price: 60 }
    ],
    stock: 50,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1546470427-e92b2c9c09d6?w=300&h=300&fit=crop'
  },
  {
    name: 'Organic Spinach',
    description: 'Fresh green spinach leaves, rich in vitamins and minerals',
    category: 'vegetables',
    pricePerUnit: [
      { unit: '250g', price: 15 },
      { unit: '500g', price: 25 },
      { unit: '1kg', price: 45 }
    ],
    stock: 30,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1574236037077-e8b46bc4b4c9?w=300&h=300&fit=crop'
  },
  {
    name: 'Fresh Carrots',
    description: 'Crunchy and sweet carrots, great for snacking or cooking',
    category: 'vegetables',
    pricePerUnit: [
      { unit: '250g', price: 18 },
      { unit: '500g', price: 30 },
      { unit: '1kg', price: 50 }
    ],
    stock: 40,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=300&h=300&fit=crop'
  },
  {
    name: 'Green Bell Peppers',
    description: 'Crisp and flavorful bell peppers, perfect for stir-fries',
    category: 'vegetables',
    pricePerUnit: [
      { unit: '250g', price: 25 },
      { unit: '500g', price: 40 },
      { unit: '1kg', price: 70 }
    ],
    stock: 25,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1583221647846-3ab9440bc4a4?w=300&h=300&fit=crop'
  },
  {
    name: 'Fresh Potatoes',
    description: 'Versatile potatoes, perfect for various cooking methods',
    category: 'vegetables',
    pricePerUnit: [
      { unit: '500g', price: 20 },
      { unit: '1kg', price: 35 }
    ],
    stock: 100,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&h=300&fit=crop'
  },
  {
    name: 'Red Onions',
    description: 'Sweet and mild red onions, great for salads and cooking',
    category: 'vegetables',
    pricePerUnit: [
      { unit: '250g', price: 15 },
      { unit: '500g', price: 25 },
      { unit: '1kg', price: 40 }
    ],
    stock: 60,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1592839676450-1da520a604f1?w=300&h=300&fit=crop'
  },
  {
    name: 'Fresh Broccoli',
    description: 'Nutritious broccoli florets, packed with vitamins',
    category: 'vegetables',
    pricePerUnit: [
      { unit: '250g', price: 30 },
      { unit: '500g', price: 50 },
      { unit: '1kg', price: 85 }
    ],
    stock: 20,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=300&h=300&fit=crop'
  },
  {
    name: 'Fresh Cucumbers',
    description: 'Cool and refreshing cucumbers, perfect for salads',
    category: 'vegetables',
    pricePerUnit: [
      { unit: '250g', price: 12 },
      { unit: '500g', price: 20 },
      { unit: '1kg', price: 35 }
    ],
    stock: 45,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1581375321224-79da6fd32f6e?w=300&h=300&fit=crop'
  },
  {
    name: 'Fresh Cauliflower',
    description: 'Versatile cauliflower, great for various dishes',
    category: 'vegetables',
    pricePerUnit: [
      { unit: '250g', price: 22 },
      { unit: '500g', price: 35 },
      { unit: '1kg', price: 60 }
    ],
    stock: 25,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1560276411-43a011133c2a?w=300&h=300&fit=crop'
  },
  {
    name: 'Green Beans',
    description: 'Crisp and tender green beans, perfect for side dishes',
    category: 'vegetables',
    pricePerUnit: [
      { unit: '250g', price: 20 },
      { unit: '500g', price: 35 },
      { unit: '1kg', price: 60 }
    ],
    stock: 30,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1512058564366-18560be4639b?w=300&h=300&fit=crop'
  },
  {
    name: 'Fresh Corn',
    description: 'Sweet and tender corn on the cob',
    category: 'vegetables',
    pricePerUnit: [
      { unit: '250g', price: 15 },
      { unit: '500g', price: 40 },
      { unit: '1kg', price: 70 }
    ],
    stock: 50,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1525373612132-b3e820b87cea?w=300&h=300&fit=crop'
  },
  {
    name: 'Fresh Lettuce',
    description: 'Crisp lettuce leaves, perfect for salads and sandwiches',
    category: 'vegetables',
    pricePerUnit: [
      { unit: '250g', price: 18 },
      { unit: '500g', price: 30 },
      { unit: '1kg', price: 50 }
    ],
    stock: 35,
    isAvailable: true,
    imageUrl: 'https://images.unsplash.com/photo-1525373612132-b3e820b87cea?w=300&h=300&fit=crop'
  }
]

async function seedProducts() {
  try {
    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/agrikart'
    await mongoose.connect(mongoUri)
    console.log('Connected to MongoDB')

    // Find a merchant user to associate with products
    const merchantUser = await User.findOne({ role: 'MERCHANT' })
    if (!merchantUser) {
      console.log('No merchant user found. Please create a merchant user first.')
      return
    }

    // Clear existing products
    await Product.deleteMany({})
    console.log('Cleared existing products')

    // Add sample products
    const products = sampleProducts.map(product => ({
      ...product,
      merchantId: merchantUser._id
    }))

    await Product.insertMany(products)
    console.log(`Added ${products.length} sample products`)

    console.log('Product seeding completed successfully!')
  } catch (error) {
    console.error('Error seeding products:', error)
  } finally {
    await mongoose.disconnect()
  }
}

// Run the seed function
seedProducts()
