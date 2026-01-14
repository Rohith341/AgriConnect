# VegKart Backend API

Node.js + Express + TypeScript + MongoDB Atlas backend for VegKart platform.

## Features

- ✅ User Authentication (JWT)
- ✅ Product Management (CRUD)
- ✅ Order Management
- ✅ Merchant Dashboard & Analytics
- ✅ Shop Status Management
- ✅ Role-based Access Control (Customer/Merchant)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the `backend` directory:

```env
PORT=4000
NODE_ENV=development

# MongoDB Atlas Connection String
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vegkart?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:5173
```

### 3. Run Development Server

```bash
npm run dev
```

The server will start on `http://localhost:4000`

### 4. Build for Production

```bash
npm run build
npm start
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Products

- `GET /api/products` - Get all products (with filters: merchantId, category, search, isAvailable)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Merchant only)
- `PUT /api/products/:id` - Update product (Merchant only)
- `DELETE /api/products/:id` - Delete product (Merchant only)
- `PATCH /api/products/:id/stock` - Update stock (Merchant only)

### Orders

- `POST /api/orders` - Create order (Customer only)
- `GET /api/orders` - Get orders (Customer gets their orders, Merchant gets shop orders)
- `GET /api/orders/:id` - Get single order
- `PATCH /api/orders/:id/status` - Update order status (Merchant only)
- `POST /api/orders/:id/cancel` - Cancel order

### Merchant

- `GET /api/merchant/dashboard/stats` - Get dashboard statistics
- `GET /api/merchant/shop/status` - Get shop status
- `PATCH /api/merchant/shop/status` - Update shop status
- `GET /api/merchant/analytics` - Get analytics (with period: day/week/month/year)

## Authentication

All protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Request/Response Examples

### Register User

```json
POST /api/auth/register
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "role": "CUSTOMER",
  "phone": "1234567890"
}
```

### Create Product

```json
POST /api/products
Authorization: Bearer <token>
{
  "name": "Fresh Tomatoes",
  "description": "Organic red tomatoes",
  "category": "Vegetables",
  "imageUrl": "https://example.com/image.jpg",
  "pricePerUnit": [
    { "unit": "1kg", "price": 80 },
    { "unit": "500g", "price": 45 }
  ],
  "stock": 50,
  "isAvailable": true
}
```

### Create Order

```json
POST /api/orders
Authorization: Bearer <token>
{
  "items": [
    {
      "productId": "product_id_here",
      "unit": "1kg",
      "quantity": 2
    }
  ],
  "deliveryAddress": {
    "street": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  },
  "paymentMethod": "COD"
}
```

## Database Models

### User
- email, password, name, role, phone, isActive

### Product
- name, description, category, imageUrl, merchantId, pricePerUnit[], stock, isAvailable

### Order
- customerId, merchantId, items[], totalAmount, paymentMethod, paymentStatus, status, deliveryAddress

### MerchantSettings
- merchantId, isShopOpen

## Error Handling

All errors follow this format:

```json
{
  "success": false,
  "message": "Error message here"
}
```

## Development

- Uses `ts-node-dev` for hot reloading
- TypeScript for type safety
- Mongoose for MongoDB ODM
- Express for routing
- JWT for authentication

## Production Deployment

1. Set `NODE_ENV=production`
2. Use strong `JWT_SECRET`
3. Configure proper `CORS_ORIGIN`
4. Use MongoDB Atlas connection string
5. Build TypeScript: `npm run build`
6. Start: `npm start`
