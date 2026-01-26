# 🧪 Complete System Testing Guide

## ✅ **System Status: FULLY OPERATIONAL**

### 🚀 **Servers Running**
- ✅ **Backend**: http://localhost:4000
- ✅ **Frontend**: http://localhost:5173
- ✅ **Database**: MongoDB Atlas Connected
- ✅ **All Dependencies**: Installed and Working

---

## 📋 **Testing Checklist**

### 🔐 **1. Authentication System**

#### **User Registration**
1. Go to http://localhost:5173/signup
2. Select role: Customer or Merchant
3. Enter phone number (10 digits)
4. Click "Send OTP"
5. Check backend console for OTP (development mode)
6. Enter OTP and continue
7. Fill in email, password, name
8. Submit registration
9. **Expected**: Successful registration and auto-login

#### **User Login**
1. Go to http://localhost:5173/login
2. Enter registered email and password
3. Select role
4. Click "Sign in"
5. **Expected**: Successful login and redirect to dashboard

#### **Forgot Password**
1. Go to http://localhost:5173/login
2. Click "Forgot password?"
3. Enter email
4. Check backend console for reset token
5. Copy reset URL and paste in browser
6. Enter new password
7. **Expected**: Password reset successful

---

### 🛒 **2. Customer Features**

#### **Browse Products**
1. Login as Customer
2. Go to http://localhost:5173/customer/products
3. **Expected**: See product grid with search and filters

#### **Add to Cart**
1. Click on any product
2. Select unit (kg, bunch, etc.)
3. Click "Add to Cart"
4. **Expected**: Product added to cart

#### **View Cart**
1. Go to http://localhost:5173/customer/cart
2. **Expected**: See cart items with totals

#### **Checkout**
1. From cart, click "Proceed to Checkout"
2. Fill delivery address
3. Select payment method (COD/Razorpay)
4. **Expected**: Order placed successfully

#### **View Orders**
1. Go to http://localhost:5173/customer/orders
2. **Expected**: See order history with status

---

### 🏪 **3. Merchant Features**

#### **Dashboard**
1. Login as Merchant
2. Go to http://localhost:5173/merchant/dashboard
3. **Expected**: See stats and shop status

#### **Add Products**
1. Go to http://localhost:5173/merchant/products
2. Click "Add Product"
3. Fill product details
4. Upload image (optional)
5. **Expected**: Product added successfully

#### **Manage Products**
1. View existing products
2. Edit product details
3. Update stock
4. **Expected**: Changes saved successfully

#### **View Orders**
1. Go to http://localhost:5173/merchant/orders
2. **Expected**: See customer orders

#### **Update Order Status**
1. Click on any order
2. Update status (Placed → Accepted → Packed → Delivered)
3. **Expected**: Status updated successfully

#### **Analytics**
1. Go to http://localhost:5173/merchant/analytics
2. **Expected**: See sales analytics and charts

---

### 💳 **4. Payment System**

#### **Razorpay Integration**
1. Add items to cart
2. Proceed to checkout
3. Select "Razorpay" payment
4. Click "Pay with Razorpay"
5. **Expected**: Razorpay modal opens
6. Complete test payment
7. **Expected**: Payment verified and order confirmed

#### **COD (Cash on Delivery)**
1. Select "COD" payment
2. Click "Place Order"
3. **Expected**: Order placed with pending payment

---

### 📱 **5. Mobile Responsiveness**

#### **Test on Different Screen Sizes**
1. Open browser dev tools
2. Test mobile view (320px width)
3. Test tablet view (768px width)
4. **Expected**: All pages responsive and usable

---

### 🔧 **6. API Endpoints Testing**

#### **Authentication**
```bash
# Send OTP
curl -X POST http://localhost:4000/api/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phone": "1234567890"}'

# Verify OTP
curl -X POST http://localhost:4000/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"phone": "1234567890", "otp": "123456"}'

# Register
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "123456", "name": "Test User", "role": "CUSTOMER", "phone": "1234567890", "tempToken": "your_temp_token"}'

# Login
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "123456"}'
```

#### **Products**
```bash
# Get all products
curl http://localhost:4000/api/products

# Create product (Merchant only)
curl -X POST http://localhost:4000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name": "Tomatoes", "category": "Vegetables", "pricePerUnit": [{"unit": "1kg", "price": 50}], "stock": 100}'
```

#### **Orders**
```bash
# Create order (Customer only)
curl -X POST http://localhost:4000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"items": [{"productId": "PRODUCT_ID", "productName": "Tomatoes", "unit": "1kg", "quantity": 2, "price": 50}], "totalAmount": 100, "paymentMethod": "COD"}'
```

---

## 🎯 **Success Criteria**

### ✅ **Must Work**
- [ ] User registration with OTP
- [ ] User login/logout
- [ ] Product browsing and search
- [ ] Add to cart functionality
- [ ] Order placement
- [ ] Payment integration
- [ ] Order management
- [ ] Mobile responsiveness

### ✅ **Should Work**
- [ ] Email notifications (if configured)
- [ ] Image uploads
- [ ] Analytics dashboard
- [ ] Order status updates
- [ ] Profile management

---

## 🚨 **Troubleshooting**

### **Common Issues**

#### **Backend Not Starting**
```bash
cd backend
npm install
npm run dev
```

#### **Frontend Not Connecting to Backend**
- Check if backend is running on port 4000
- Verify API_BASE_URL in frontend
- Check CORS settings

#### **Database Connection Issues**
- Verify MONGODB_URI in .env
- Check MongoDB Atlas cluster status
- Verify IP whitelist in Atlas

#### **OTP Not Working**
- Check Twilio credentials in .env
- Verify phone number format (10 digits)
- Check backend console for test OTP

#### **Payment Issues**
- Verify Razorpay keys in .env
- Check frontend Razorpay integration
- Test with smaller amounts

---

## 📊 **Performance Monitoring**

### **Backend Health Check**
```bash
curl http://localhost:4000/health
```

### **API Response Time**
- All API calls should respond within 2 seconds
- Database queries should be optimized
- Image uploads should have progress indicators

---

## 🎉 **Final Verification**

Once all tests pass:
1. ✅ **Authentication**: Complete OTP-based system
2. ✅ **E-commerce**: Full product-to-order flow
3. ✅ **Payments**: Razorpay + COD integration
4. ✅ **Mobile**: Responsive design
5. ✅ **Database**: MongoDB Atlas connected
6. ✅ **API**: All endpoints functional

**🚀 System is ready for production!**
