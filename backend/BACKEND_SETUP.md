# Backend Setup Guide

## ✅ Backend Implementation Complete!

All backend APIs have been implemented. Here's what you need to do:

## Step 1: Create .env File

Create a `.env` file in the `backend` directory with your MongoDB Atlas connection string:

```env
PORT=4000
NODE_ENV=development

# MongoDB Atlas Connection String
# Replace with your actual MongoDB Atlas connection string
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vegkart?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
JWT_EXPIRES_IN=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:5173
```

## Step 2: Get MongoDB Atlas Connection String

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster (if you don't have one)
3. Click "Connect" on your cluster
4. Choose "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your database password
7. Replace `<dbname>` with `vegkart` (or your preferred database name)

Example:
```
mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/vegkart?retryWrites=true&w=majority
```

## Step 3: Install Dependencies

```bash
cd backend
npm install
```

## Step 4: Start the Server

```bash
npm run dev
```

You should see:
```
✅ Connected to MongoDB Atlas
🚀 VegKart backend running on port 4000
📡 Health check: http://localhost:4000/health
🔗 API base: http://localhost:4000/api
```

## Step 5: Test the API

### Health Check
```bash
curl http://localhost:4000/health
```

### Register a User
```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User",
    "role": "CUSTOMER"
  }'
```

## API Endpoints Summary

### Authentication
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user (Protected)

### Products
- `GET /api/products` - List products
- `GET /api/products/:id` - Get product
- `POST /api/products` - Create product (Merchant)
- `PUT /api/products/:id` - Update product (Merchant)
- `DELETE /api/products/:id` - Delete product (Merchant)
- `PATCH /api/products/:id/stock` - Update stock (Merchant)

### Orders
- `POST /api/orders` - Create order (Customer)
- `GET /api/orders` - List orders
- `GET /api/orders/:id` - Get order
- `PATCH /api/orders/:id/status` - Update status (Merchant)
- `POST /api/orders/:id/cancel` - Cancel order

### Merchant
- `GET /api/merchant/dashboard/stats` - Dashboard stats
- `GET /api/merchant/shop/status` - Shop status
- `PATCH /api/merchant/shop/status` - Update shop status
- `GET /api/merchant/analytics` - Analytics data

## Database Models

### User
- email, password (hashed), name, role, phone, isActive

### Product
- name, description, category, imageUrl, merchantId, pricePerUnit[], stock, isAvailable

### Order
- customerId, merchantId, items[], totalAmount, paymentMethod, paymentStatus, status, deliveryAddress

### MerchantSettings
- merchantId, isShopOpen

## Next Steps

1. ✅ Backend is ready
2. ⏳ Connect frontend to backend APIs
3. ⏳ Add Razorpay payment integration
4. ⏳ Add AWS S3 image upload

## Troubleshooting

### MongoDB Connection Issues
- Check your connection string format
- Ensure your IP is whitelisted in MongoDB Atlas
- Verify database user credentials
- Check network connectivity

### Port Already in Use
- Change PORT in .env file
- Or kill the process using port 4000

### JWT Errors
- Ensure JWT_SECRET is set
- Use a strong secret (min 32 characters)
