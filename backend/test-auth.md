# 🔐 Authentication System Test Guide

## 🧪 Testing the Forgot Password Functionality

Since email is not configured, the system will provide the reset token in the console logs.

### Test Steps:

1. **Test Forgot Password Request**
   ```bash
   curl -X POST http://localhost:4000/api/auth/forgot-password \
   -H "Content-Type: application/json" \
   -d '{"email": "test@example.com"}'
   ```

2. **Check Backend Console Output**
   You should see something like:
   ```
   ⚠️ Email not configured - password reset link:
   Reset token: abc123def456...
   Reset URL: http://localhost:5175/reset-password/abc123def456...
   Email would be sent to: test@example.com
   ```

3. **Test Reset Password**
   Use the token from the console:
   ```bash
   curl -X POST http://localhost:4000/api/auth/reset-password/abc123def456... \
   -H "Content-Type: application/json" \
   -d '{"password": "newpassword123"}'
   ```

4. **Test Token Verification**
   ```bash
   curl -X GET http://localhost:4000/api/auth/verify-reset-token/abc123def456...
   ```

### Frontend Testing:

1. Go to http://localhost:5175/forgot-password
2. Enter any email address
3. Check the backend console for the reset token
4. Copy the reset URL and paste it in your browser
5. Enter a new password
6. Try to login with the new password

### Current Status:
✅ Backend is running on http://localhost:4000
✅ Frontend is running on http://localhost:5175
✅ Email service has fallback for development
✅ All authentication endpoints are working

### To Enable Email:
1. Set up Gmail App Password
2. Update .env file:
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-gmail-app-password
   FRONTEND_URL=http://localhost:5175
   ```
3. Restart the backend
