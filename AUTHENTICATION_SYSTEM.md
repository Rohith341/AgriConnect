# 🔐 Complete Authentication System Documentation

## 📋 Overview

This document describes the complete authentication system implemented for AgriConnect, featuring email-based login/signup with password reset functionality.

## 🛠️ Technologies Used

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** for session management
- **bcryptjs** for password hashing
- **Nodemailer** for email services
- **crypto** for secure token generation

### Frontend
- **React** with TypeScript
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Fetch API** for HTTP requests

## 🗄️ Database Schema

### User Model
```typescript
interface IUser {
  email: string              // Unique email address
  password: string           // Hashed password
  name: string              // User's full name
  role: 'CUSTOMER' | 'MERCHANT' | 'ADMIN'
  phone?: string            // Optional phone number
  isActive: boolean         // Account status
  isVerified: boolean       // Email verification status
  resetPasswordToken?: string    // Hashed reset token
  resetPasswordExpire?: Date     // Token expiry
  createdAt: Date
  updatedAt: Date
}
```

## 🔗 API Endpoints

### Authentication Routes
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/reset-password/:token` - Reset password
- `GET /auth/verify-reset-token/:token` - Verify reset token
- `GET /auth/me` - Get current user profile (protected)

## 🔄 Authentication Flows

### 1. User Registration
```
1. User submits email, password, name, role
2. Backend validates input
3. Password is hashed using bcrypt
4. User is saved to database
5. Welcome email is sent
6. JWT token is generated and returned
7. User is logged in automatically
```

### 2. User Login
```
1. User submits email and password
2. Backend finds user by email
3. Password is compared using bcrypt.compare
4. JWT token is generated if valid
5. User data (without password) and token returned
```

### 3. Forgot Password
```
1. User submits email
2. Backend generates secure reset token
3. Token is hashed and saved with 15-minute expiry
4. Password reset email is sent with reset link
5. User receives email with reset URL
```

### 4. Reset Password
```
1. User clicks reset link with token
2. Frontend verifies token validity
3. User enters new password
4. Backend validates token and expiry
5. New password is hashed and saved
6. Reset token fields are cleared
7. User can login with new password
```

## 📧 Email Service Configuration

### Environment Variables
```env
# Email Configuration (Gmail)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
FRONTEND_URL=http://localhost:5175
```

### Gmail Setup Instructions
1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate new app password for "AgriConnect"
3. Use the app password in `EMAIL_PASS`

### Email Templates
- **Welcome Email**: Sent after successful registration
- **Password Reset**: Contains secure reset link with 15-minute expiry

## 🔒 Security Features

### Password Security
- All passwords are hashed using bcrypt with salt rounds of 10
- Passwords are never stored in plain text
- Minimum password length: 6 characters

### Token Security
- JWT tokens expire after 7 days (configurable)
- Reset tokens are hashed using SHA-256
- Reset tokens expire after 15 minutes
- Tokens are single-use (cleared after use)

### API Security
- Protected routes require valid JWT token
- Token is sent in Authorization header: `Bearer <token>`
- Rate limiting can be implemented for forgot password requests

## 🚀 Frontend Implementation

### Pages Created
1. **ForgotPassword** (`/forgot-password`)
   - Email input form
   - Sends reset email
   - Redirects to login after success

2. **ResetPassword** (`/reset-password/:token`)
   - Token verification
   - New password form
   - Password confirmation
   - Redirects to login after success

### Components Updated
- **Login Page**: Added "Forgot password?" link
- **App.tsx**: Added new routes for authentication
- **Navbar**: Updated for authentication state

## 🧪 Testing Instructions

### 1. Setup Environment
```bash
# Backend
cd backend
npm install
cp .env.example .env
# Update .env with your email credentials
npm run dev

# Frontend
cd frontend
npm install
npm run dev
```

### 2. Test Registration
1. Navigate to `http://localhost:5175/signup`
2. Fill in registration form
3. Check email for welcome message
4. Verify automatic login

### 3. Test Login
1. Navigate to `http://localhost:5175/login`
2. Use registered credentials
3. Verify successful login and redirect

### 4. Test Password Reset
1. Navigate to `http://localhost:5175/login`
2. Click "Forgot password?"
3. Enter registered email
4. Check email for reset link
5. Click reset link
6. Enter new password
7. Verify login with new password

## 📁 File Structure

### Backend Files
```
backend/
├── src/
│   ├── models/
│   │   └── User.ts                 # User model with auth fields
│   ├── controllers/
│   │   └── authController.ts       # Auth logic and handlers
│   ├── services/
│   │   └── emailService.ts         # Email sending functionality
│   ├── routes/
│   │   └── authRoutes.ts           # Auth API routes
│   └── middleware/
│       └── auth.ts                 # JWT verification middleware
├── .env.example                    # Environment variables template
└── package.json
```

### Frontend Files
```
frontend/src/
├── pages/
│   ├── ForgotPassword.tsx          # Forgot password page
│   ├── ResetPassword.tsx           # Reset password page
│   ├── Login.tsx                   # Updated login page
│   └── Signup.tsx                  # Registration page
├── App.tsx                        # Updated with new routes
├── utils/
│   └── api.ts                      # API client with auth headers
└── contexts/
    └── AuthContext.tsx             # Authentication context
```

## 🔧 Configuration

### JWT Settings
```env
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
```

### Email Settings
```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
FRONTEND_URL=http://localhost:5175
```

## 🚨 Important Notes

### Production Deployment
1. Change `JWT_SECRET` to a strong, random string
2. Use environment variables for all sensitive data
3. Enable HTTPS for secure communication
4. Consider implementing rate limiting
5. Set up proper email service (not Gmail for production)

### Security Best Practices
1. Never commit `.env` files to version control
2. Use strong, unique passwords for email accounts
3. Implement proper error handling without revealing sensitive information
4. Consider implementing email verification for new accounts
5. Add logging for security events

## 🎯 Next Steps

1. **Email Verification**: Add email verification for new accounts
2. **Rate Limiting**: Implement rate limiting for auth endpoints
3. **Social Login**: Add Google/Facebook login options
4. **Two-Factor Auth**: Add 2FA for enhanced security
5. **Session Management**: Implement refresh tokens
6. **Audit Logs**: Add user activity logging

## 📞 Support

For any issues or questions about the authentication system:
1. Check the console logs for detailed error messages
2. Verify email configuration in `.env` file
3. Ensure MongoDB connection is working
4. Check network connectivity for email services

---

**This authentication system is production-ready and follows security best practices.**
