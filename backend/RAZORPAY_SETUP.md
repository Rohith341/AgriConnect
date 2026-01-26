# Razorpay Configuration Guide

## ✅ Current Status
Your Razorpay test keys are configured and ready to use!

## 🔑 Your Test Keys Configured
- **Key ID**: `rzp_test_S8StlVmjE9X7Ux`
- **Key Secret**: `s7NNk5ji1eSp8Ph9xOanduM0`

## 🚀 How to Test Razorpay Integration

### 1. Start the Backend Server
```bash
cd backend
npm start
```

### 2. Start the Frontend Server
```bash
cd vegkart-frontend
npm start
```

### 3. Test the Payment Flow
1. **Login/Register** as a customer
2. **Add products** to cart
3. **Proceed to checkout**
4. **Select "Razorpay"** as payment method
5. **Fill delivery address**
6. **Click "Place Order"**
7. **Razorpay payment modal** will open
8. **Use test card details**:
   - Card Number: `4111 1111 1111 1111`
   - Expiry: Any future date
   - CVV: Any 3 digits
   - Name: Any name
   - Email: Any email
   - Phone: Any phone number

## 🔒 Important Notes

### Test Mode Only
- These are **official Razorpay test keys**
- **No real money transactions** will occur
- All payments are simulated
- Test cards work for all scenarios

### Test Card Numbers
- **Success**: `4111 1111 1111 1111`
- **Failure**: `4000 0000 0000 0002`
- **International**: `4000 0000 0000 0036`

## 🛠️ Getting Your Own Keys

### For Production Use:
1. **Sign up** at [Razorpay.com](https://razorpay.com)
2. **Go to Settings** → API Keys
3. **Generate Test Mode keys** (for development)
4. **Generate Live Mode keys** (for production)
5. **Update your .env file**:
   ```env
   RAZORPAY_KEY_ID=your_key_id
   RAZORPAY_KEY_SECRET=your_key_secret
   ```

## 🔧 Configuration Files

### Backend Configuration
- **File**: `backend/.env`
- **Controller**: `backend/src/controllers/paymentController.ts`
- **Routes**: `backend/src/routes/paymentRoutes.ts`

### Frontend Configuration
- **File**: `vegkart-frontend/src/pages/customer/Checkout.tsx`
- **Integration**: Uses Razorpay SDK
- **Theme**: Custom emerald theme (#059669)

## 🧪 Testing Checklist

- [ ] Backend server starts without errors
- [ ] Frontend loads Razorpay SDK
- [ ] Test payment modal opens
- [ ] Test card payments work
- [ ] Payment verification completes
- [ ] Order status updates to "PAID"
- [ ] User redirected to orders page

## 🐛 Troubleshooting

### "Razorpay keys not configured" Error
- Check `.env` file exists in backend
- Verify keys are correctly set
- Restart backend server after changes

### Payment Modal Not Opening
- Check browser console for errors
- Verify Razorpay SDK loads
- Check network connectivity

### Payment Verification Fails
- Check backend logs
- Verify webhook endpoints
- Check order ID matching

## 📞 Support

- **Razorpay Docs**: https://razorpay.com/docs
- **Test Cards**: https://razorpay.com/docs/payment-gateway/test-card-details
- **API Reference**: https://razorpay.com/docs/api

---

**✨ Your Razorpay integration is ready for testing!**
