# Frontend Troubleshooting Guide

## "Failed to fetch" Error on Registration/Login

### Common Causes & Solutions

#### 1. Backend Server Not Running
**Symptom:** "Failed to fetch" or "Cannot connect to backend server"

**Solution:**
```bash
cd backend
npm run dev
```

You should see:
```
✅ Connected to MongoDB Atlas
🚀 VegKart backend running on port 4000
```

#### 2. Wrong API URL
**Check:** Open browser console and look for:
```
🔗 API Base URL: http://localhost:4000/api
```

If it shows a different URL, create `.env` file in `vegkart-frontend`:
```env
VITE_API_BASE_URL=http://localhost:4000/api
```

#### 3. CORS Error
**Symptom:** Browser console shows CORS error

**Solution:** 
- Check backend `.env` has: `CORS_ORIGIN=http://localhost:5173`
- Restart backend server
- Clear browser cache

#### 4. Port Mismatch
**Check:**
- Frontend running on: `http://localhost:5173`
- Backend running on: `http://localhost:4000`

If ports are different, update:
- Frontend `.env`: `VITE_API_BASE_URL=http://localhost:YOUR_PORT/api`
- Backend `.env`: `CORS_ORIGIN=http://localhost:YOUR_FRONTEND_PORT`

#### 5. Network/Firewall Issue
**Solution:**
- Check firewall isn't blocking port 4000
- Try accessing `http://localhost:4000/health` directly in browser
- Should return: `{"status":"ok","service":"vegkart-backend",...}`

### Quick Diagnostic Steps

1. **Check Backend is Running**
   ```bash
   curl http://localhost:4000/health
   ```
   Or open in browser: http://localhost:4000/health

2. **Check Browser Console**
   - Open DevTools (F12)
   - Go to Console tab
   - Look for error messages
   - Check Network tab for failed requests

3. **Check API URL**
   - Console should show: `🔗 API Base URL: http://localhost:4000/api`
   - If not, create `.env` file in frontend root

4. **Test Registration Manually**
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

### Still Not Working?

1. Check both servers are running:
   - Backend: `http://localhost:4000/health`
   - Frontend: `http://localhost:5173`

2. Check browser console for specific error

3. Check backend terminal for error logs

4. Verify MongoDB connection (backend should show "✅ Connected to MongoDB Atlas")
