import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import morgan from 'morgan'
import path from 'path'
import authRoutes from './routes/authRoutes'
import productRoutes from './routes/productRoutes'
import orderRoutes from './routes/orderRoutes'
import merchantRoutes from './routes/merchantRoutes'
import uploadRoutes from './routes/uploadRoutes'
import paymentRoutes from './routes/paymentRoutes'
import { errorHandler, notFound } from './middleware/errorHandler'

dotenv.config()
const app = express()

// Connect to MongoDB
const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI
    if (!mongoUri) {
      throw new Error('MongoDB connection string not found. Please set MONGODB_URI in .env file')
    }

    // Validate connection string format
    if (!mongoUri.startsWith('mongodb://') && !mongoUri.startsWith('mongodb+srv://')) {
      throw new Error('Invalid MongoDB connection string format. Must start with mongodb:// or mongodb+srv://')
    }

    // Check for placeholder values
    if (mongoUri.includes('cluster0.abcde') || mongoUri.includes('<') || mongoUri.includes('your-')) {
      throw new Error('MongoDB connection string contains placeholder values. Please update .env file with your actual MongoDB Atlas connection string.')
    }

    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000, // 10 seconds timeout
      socketTimeoutMS: 45000, // 45 seconds socket timeout
    })
    console.log('✅ Connected to MongoDB Atlas')
  } catch (error: any) {
    console.error('❌ MongoDB connection error:', error.message)
    
    // Provide helpful error messages
    if (error.message.includes('ENOTFOUND') || error.message.includes('querySrv')) {
      console.error('\n💡 Troubleshooting tips:')
      console.error('1. Check if your MongoDB Atlas cluster is running')
      console.error('2. Verify your connection string in .env file')
      console.error('3. Make sure you\'ve whitelisted your IP address in MongoDB Atlas')
      console.error('4. Connection string format should be: mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true&w=majority')
    }
    
    process.exit(1)
  }
}

connectDB()

// Middleware
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  'http://localhost:3000',
]

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true)
      
      if (allowedOrigins.indexOf(origin) !== -1 || process.env.CORS_ORIGIN === origin) {
        callback(null, true)
      } else {
        callback(null, true) // Allow all origins in development
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
)
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'))
}

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'vegkart-backend', timestamp: new Date().toISOString() })
})

// API info endpoint
app.get('/api', (req, res) => {
  res.json({ 
    success: true,
    message: 'VegKart API is running',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      products: '/api/products',
      orders: '/api/orders',
      merchant: '/api/merchant'
    }
  })
})

// ✅ Add /api prefix to all routes
app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/merchant', merchantRoutes) // Fixed: /merchant (singular) to match frontend
app.use('/api/upload', uploadRoutes)
app.use('/api/payments', paymentRoutes)

// Error handling middleware (must be last)
app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`)
})

