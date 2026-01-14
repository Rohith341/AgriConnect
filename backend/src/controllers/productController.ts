import { Request, Response } from 'express'
import { Product, IProduct } from '../models/Product'
import { AuthRequest } from '../middleware/auth'

// Get all products (for customers) or merchant's products
export const getProducts = async (req: Request, res: Response) => {
  try {
    const { merchantId, category, search, isAvailable } = req.query
    const authReq = req as AuthRequest

    let query: any = {}

    // If merchantId is provided, filter by merchant
    if (merchantId) {
      query.merchantId = merchantId
    } else if (authReq.user?.role === 'MERCHANT') {
      // If merchant is logged in, show only their products
      query.merchantId = authReq.user._id
    }

    // Filter by category
    if (category && category !== 'all') {
      query.category = category
    }

    // Filter by availability
    if (isAvailable !== undefined) {
      query.isAvailable = isAvailable === 'true'
    }

    // Text search - use regex instead of $text for better compatibility
    if (search) {
      query.$or = [
        { name: { $regex: search as string, $options: 'i' } },
        { description: { $regex: search as string, $options: 'i' } },
        { category: { $regex: search as string, $options: 'i' } },
      ]
    }

    const products = await Product.find(query)
      .populate('merchantId', 'name email')
      .sort({ createdAt: -1 })

    res.json({
      success: true,
      count: products.length,
      products: products.map((p) => ({
        _id: p._id,
        name: p.name,
        description: p.description,
        category: p.category,
        imageUrl: p.imageUrl,
        merchantId: p.merchantId,
        merchantName: (p.merchantId as any)?.name || 'Unknown',
        pricePerUnit: p.pricePerUnit,
        stock: p.stock,
        isAvailable: p.isAvailable,
        createdAt: p.createdAt,
        updatedAt: p.updatedAt,
      })),
    })
  } catch (error: any) {
    console.error('Get products error:', error)
    res.status(500).json({ success: false, message: 'Server error', error: error.message })
  }
}

// Get single product by ID
export const getProductById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params

    const product = await Product.findById(id).populate('merchantId', 'name email')

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' })
    }

    res.json({
      success: true,
      product: {
        _id: product._id,
        name: product.name,
        description: product.description,
        category: product.category,
        imageUrl: product.imageUrl,
        merchantId: product.merchantId,
        merchantName: (product.merchantId as any)?.name || 'Unknown',
        pricePerUnit: product.pricePerUnit,
        stock: product.stock,
        isAvailable: product.isAvailable,
        createdAt: product.createdAt,
        updatedAt: product.updatedAt,
      },
    })
  } catch (error: any) {
    console.error('Get product error:', error)
    res.status(500).json({ success: false, message: 'Server error', error: error.message })
  }
}

// Create new product (Merchant only)
export const createProduct = async (req: AuthRequest, res: Response) => {
  try {
    const { name, description, category, imageUrl, pricePerUnit, stock, isAvailable } = req.body

    // Validation
    if (!name || !category || !pricePerUnit || pricePerUnit.length === 0) {
      return res.status(400).json({ success: false, message: 'Missing required fields' })
    }

    if (!req.user || req.user.role !== 'MERCHANT') {
      return res.status(403).json({ success: false, message: 'Only merchants can create products' })
    }

    // Create product
    const product = new Product({
      name,
      description,
      category,
      imageUrl,
      merchantId: req.user._id,
      pricePerUnit,
      stock: stock || 0,
      isAvailable: isAvailable !== undefined ? isAvailable : true,
    })

    await product.save()

    const populatedProduct = await Product.findById(product._id).populate('merchantId', 'name email')

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product: {
        _id: populatedProduct!._id,
        name: populatedProduct!.name,
        description: populatedProduct!.description,
        category: populatedProduct!.category,
        imageUrl: populatedProduct!.imageUrl,
        merchantId: populatedProduct!.merchantId,
        merchantName: (populatedProduct!.merchantId as any)?.name || 'Unknown',
        pricePerUnit: populatedProduct!.pricePerUnit,
        stock: populatedProduct!.stock,
        isAvailable: populatedProduct!.isAvailable,
        createdAt: populatedProduct!.createdAt,
        updatedAt: populatedProduct!.updatedAt,
      },
    })
  } catch (error: any) {
    console.error('Create product error:', error)
    res.status(500).json({ success: false, message: 'Server error', error: error.message })
  }
}

// Update product (Merchant only, own products)
export const updateProduct = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params
    const { name, description, category, imageUrl, pricePerUnit, stock, isAvailable } = req.body

    if (!req.user || req.user.role !== 'MERCHANT') {
      return res.status(403).json({ success: false, message: 'Only merchants can update products' })
    }

    const product = await Product.findById(id)

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' })
    }

    // Check if product belongs to the merchant
    if (product.merchantId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'You can only update your own products' })
    }

    // Update fields
    if (name) product.name = name
    if (description !== undefined) product.description = description
    if (category) product.category = category
    if (imageUrl !== undefined) product.imageUrl = imageUrl
    if (pricePerUnit) product.pricePerUnit = pricePerUnit
    if (stock !== undefined) product.stock = stock
    if (isAvailable !== undefined) product.isAvailable = isAvailable

    await product.save()

    const populatedProduct = await Product.findById(product._id).populate('merchantId', 'name email')

    res.json({
      success: true,
      message: 'Product updated successfully',
      product: {
        _id: populatedProduct!._id,
        name: populatedProduct!.name,
        description: populatedProduct!.description,
        category: populatedProduct!.category,
        imageUrl: populatedProduct!.imageUrl,
        merchantId: populatedProduct!.merchantId,
        merchantName: (populatedProduct!.merchantId as any)?.name || 'Unknown',
        pricePerUnit: populatedProduct!.pricePerUnit,
        stock: populatedProduct!.stock,
        isAvailable: populatedProduct!.isAvailable,
        createdAt: populatedProduct!.createdAt,
        updatedAt: populatedProduct!.updatedAt,
      },
    })
  } catch (error: any) {
    console.error('Update product error:', error)
    res.status(500).json({ success: false, message: 'Server error', error: error.message })
  }
}

// Delete product (Merchant only, own products)
export const deleteProduct = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params

    if (!req.user || req.user.role !== 'MERCHANT') {
      return res.status(403).json({ success: false, message: 'Only merchants can delete products' })
    }

    const product = await Product.findById(id)

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' })
    }

    // Check if product belongs to the merchant
    if (product.merchantId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'You can only delete your own products' })
    }

    await Product.findByIdAndDelete(id)

    res.json({
      success: true,
      message: 'Product deleted successfully',
    })
  } catch (error: any) {
    console.error('Delete product error:', error)
    res.status(500).json({ success: false, message: 'Server error', error: error.message })
  }
}

// Update product stock (Merchant only)
export const updateStock = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params
    const { stock } = req.body

    if (!req.user || req.user.role !== 'MERCHANT') {
      return res.status(403).json({ success: false, message: 'Only merchants can update stock' })
    }

    if (stock === undefined || stock < 0) {
      return res.status(400).json({ success: false, message: 'Valid stock value is required' })
    }

    const product = await Product.findById(id)

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' })
    }

    // Check if product belongs to the merchant
    if (product.merchantId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'You can only update stock for your own products' })
    }

    product.stock = stock
    product.isAvailable = stock > 0

    await product.save()

    res.json({
      success: true,
      message: 'Stock updated successfully',
      product: {
        _id: product._id,
        stock: product.stock,
        isAvailable: product.isAvailable,
      },
    })
  } catch (error: any) {
    console.error('Update stock error:', error)
    res.status(500).json({ success: false, message: 'Server error', error: error.message })
  }
}
