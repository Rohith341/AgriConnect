# Backend Environment Setup

## Quick Setup

1. **Create `.env` file in `backend/` directory:**

```bash
cd backend
```

2. **Copy the example and fill in your values:**

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/vegkart

# Server Configuration
PORT=4000
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:5174
FRONTEND_URL=http://localhost:5174

# JWT Configuration
# Use this generated secret (64 characters):
JWT_SECRET=c6f1c4f54709a43ae9150350d387b1bdb1fbe691fae1972e5b62d003e321aded
JWT_EXPIRES_IN=7d
```

## Razorpay (Payments)

If you want to enable Razorpay payments (UPI / cards / wallets), add the following to your `backend/.env` file:

```env
# Razorpay API keys
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Optional: webhook secret (configure this in Razorpay dashboard and set the same value here)
RAZORPAY_WEBHOOK_SECRET=your_razorpay_webhook_secret
```

Notes:
- The backend exposes endpoints under `/api/payments/razorpay/*` to create orders, verify payment signatures from the frontend, and receive webhooks.
- For secure webhook verification set `RAZORPAY_WEBHOOK_SECRET` in the dashboard and in this `.env`.
- Amounts should be passed in rupees from the frontend; the backend converts to paise before calling Razorpay.

## Generate New JWT Secret

To generate a new secure JWT secret (32+ characters):

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

This will output a 64-character hexadecimal string perfect for JWT_SECRET.

## Verify Setup

1. Check `.env` file exists: `ls -la backend/.env` (or `dir backend\.env` on Windows)
2. Start backend: `npm run dev`
3. Test health endpoint: `curl http://localhost:4000/health`
4. Test API endpoint: `curl http://localhost:4000/api`

## Troubleshooting

- **JWT_SECRET not defined**: Make sure `.env` file exists in `backend/` directory
- **MongoDB connection error**: Check `MONGODB_URI` is correct
- **CORS errors**: Verify `CORS_ORIGIN` matches your frontend URL (e.g., `http://localhost:5174`)
