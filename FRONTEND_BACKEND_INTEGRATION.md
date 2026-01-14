# Frontend-Backend Integration Guide

## ✅ What's Already Connected

1. **Authentication** ✅
   - Login API connected
   - Register API connected
   - Token storage working
   - AuthContext using real APIs

2. **API Client** ✅
   - `src/utils/api.ts` - Ready to use
   - Handles GET, POST, PUT, PATCH, DELETE
   - Includes JWT token in headers

## 🔄 Next Steps: Connect Remaining Pages

### Priority 1: Customer Pages

#### 1. Products Page (`src/pages/customer/Products.tsx`)
**Current:** Uses mock data  
**Need:** Fetch from `/api/products`

**API Endpoint:**
```
GET /api/products?category=Vegetables&search=tomato
```

#### 2. Cart & Checkout (`src/pages/customer/Cart.tsx`, `Checkout.tsx`)
**Current:** Uses local storage only  
**Need:** Create orders via API

**API Endpoint:**
```
POST /api/orders
Body: {
  items: [{ productId, unit, quantity }],
  deliveryAddress: { street, city, state, pincode },
  paymentMethod: "COD" | "RAZORPAY"
}
```

#### 3. Orders Page (`src/pages/customer/Orders.tsx`)
**Current:** Uses mock data  
**Need:** Fetch from `/api/orders`

**API Endpoint:**
```
GET /api/orders
Authorization: Bearer <token>
```

### Priority 2: Merchant Pages

#### 4. Merchant Products (`src/pages/merchant/Products.tsx`)
**Current:** Uses mock data  
**Need:** CRUD operations

**API Endpoints:**
- `GET /api/products` - List products (merchant's own)
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `PATCH /api/products/:id/stock` - Update stock

#### 5. Merchant Orders (`src/pages/merchant/Orders.tsx`)
**Current:** Uses mock data  
**Need:** Fetch and update orders

**API Endpoints:**
- `GET /api/orders` - List orders (merchant's shop)
- `PATCH /api/orders/:id/status` - Update order status

#### 6. Merchant Dashboard (`src/pages/merchant/Dashboard.tsx`)
**Current:** Uses mock data  
**Need:** Fetch real stats

**API Endpoint:**
```
GET /api/merchant/dashboard/stats
```

#### 7. Shop Status (`src/pages/merchant/Dashboard.tsx`)
**Current:** Local state only  
**Need:** API integration

**API Endpoints:**
- `GET /api/merchant/shop/status`
- `PATCH /api/merchant/shop/status` - Update status

#### 8. Analytics (`src/pages/merchant/Analytics.tsx`)
**Current:** Uses mock data  
**Need:** Fetch real analytics

**API Endpoint:**
```
GET /api/merchant/analytics?period=month
```

## 🚀 Quick Start: Test Current Setup

### 1. Start Backend (if not running)
```bash
cd backend
npm run dev
```

### 2. Start Frontend
```bash
cd vegkart-frontend
npm run dev
```

### 3. Test Authentication
1. Open http://localhost:5173
2. Click "Get started" → Sign up as Customer
3. Fill form and submit
4. Should redirect to Products page
5. Check browser console for any errors

### 4. Test Login
1. Logout
2. Login with same credentials
3. Should work and redirect correctly

## 📋 Integration Checklist

### Customer Features
- [ ] Products page fetches from API
- [ ] Product search/filter works
- [ ] Add to cart works
- [ ] Cart persists (already working)
- [ ] Checkout creates order via API
- [ ] Orders page shows real orders
- [ ] Order status updates reflect

### Merchant Features
- [ ] Dashboard shows real stats
- [ ] Shop status toggle works
- [ ] Products CRUD works
- [ ] Orders list shows real orders
- [ ] Order status updates work
- [ ] Analytics shows real data

## 🛠️ Ready to Integrate?

I can help you connect each page step by step. Let me know which page you want to start with, or I can do them all at once!

**Recommended order:**
1. Products page (Customer) - Most important
2. Orders page (Customer) - See order history
3. Checkout - Complete order flow
4. Merchant Products - Manage inventory
5. Merchant Orders - Process orders
6. Dashboard & Analytics - Business insights
