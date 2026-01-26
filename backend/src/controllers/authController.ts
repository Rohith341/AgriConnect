import { Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { User } from '../models/User'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production'
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d'

// Register new user (without OTP verification)
export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, name, role, phone, tempToken } = req.body

    // Validation
    if (!email || !password || !name || !role || !phone) {
      return res.status(400).json({ message: 'Missing required fields' })
    }

    // Verify OTP was completed using tempToken
    if (!tempToken) {
      return res.status(400).json({ message: 'Phone number verification required' })
    }

    // Verify temp token
    let decodedToken: any
    try {
      decodedToken = jwt.verify(tempToken, JWT_SECRET)
      if (!decodedToken.verified || decodedToken.phone !== phone) {
        return res.status(400).json({ message: 'Invalid or expired verification token' })
      }
    } catch (err) {
      return res.status(400).json({ message: 'Invalid or expired verification token' })
    }

    if (!['CUSTOMER', 'MERCHANT'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' })
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' })
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email: email.toLowerCase() }, { phone }],
    })
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email or phone' })
    }

    // Hash password manually
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    // Create user
    const user = new User({
      email: email.toLowerCase(),
      password: hashedPassword,
      name,
      role,
      phone,
    })

    await user.save()

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: user._id.toString(),
        email: user.email,
        role: user.role,
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    )

    // Return user data (without password)
    const userResponse = {
      _id: user._id,
      email: user.email,
      name: user.name,
      role: user.role,
      phone: user.phone,
      createdAt: user.createdAt,
    }

    res.status(201).json({
      message: 'User registered successfully',
      user: userResponse,
      token,
    })
  } catch (error: any) {
    console.error('Registration error:', error)
    res.status(500).json({ message: 'Server error during registration', error: error.message })
  }
}

// Login user
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    // Find user (include password for comparison)
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password')
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(401).json({ message: 'Account is deactivated' })
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password)
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: user._id.toString(),
        email: user.email,
        role: user.role,
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    )

    // Return user data (without password)
    const userResponse = {
      _id: user._id,
      email: user.email,
      name: user.name,
      role: user.role,
      phone: user.phone,
      createdAt: user.createdAt,
    }

    res.json({
      message: 'Login successful',
      user: userResponse,
      token,
    })
  } catch (error: any) {
    console.error('Login error:', error)
    res.status(500).json({ message: 'Server error during login', error: error.message })
  }
}

// Get current user profile
export const getMe = async (req: Request, res: Response) => {
  try {
    const authReq = req as any
    const userId = authReq.user?._id

    if (!userId) {
      return res.status(401).json({ message: 'User not authenticated' })
    }

    const user = await User.findById(userId).select('-password')
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    res.json({ user })
  } catch (error: any) {
    console.error('Get me error:', error)
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}
