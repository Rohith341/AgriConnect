// Helper script to create .env file
// Run: node setup-env.js

const fs = require('fs');
const path = require('path');

const envContent = `# Server Configuration
PORT=4000
NODE_ENV=development

# MongoDB Atlas Connection
# IMPORTANT: Replace <db_password> with your actual MongoDB Atlas database password
# If your password has special characters, URL-encode them:
# @ = %40, # = %23, % = %25, / = %2F, : = %3A
MONGODB_URI=mongodb+srv://vegkart_db:<db_password>@vegkart-cluster.lr8fbph.mongodb.net/vegkart?retryWrites=true&w=majority&appName=vegkart-cluster

# JWT Configuration
# IMPORTANT: Change this to a strong secret key in production (minimum 32 characters)
JWT_SECRET=vegkart-super-secret-jwt-key-change-in-production-min-32-chars-long

# JWT Token Expiration
JWT_EXPIRES_IN=7d

# CORS Configuration
# Frontend URL - Update this if your frontend runs on a different port
CORS_ORIGIN=http://localhost:5173

# Razorpay Configuration (for future payment integration)
# RAZORPAY_KEY_ID=your_razorpay_key_id
# RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# AWS S3 Configuration (for future image uploads)
# AWS_ACCESS_KEY_ID=your_aws_access_key
# AWS_SECRET_ACCESS_KEY=your_aws_secret_key
# AWS_REGION=your_aws_region
# AWS_S3_BUCKET_NAME=vegkart-images
`;

const envPath = path.join(__dirname, '.env');

if (fs.existsSync(envPath)) {
  console.log('⚠️  .env file already exists!');
  console.log('📝 Please edit it manually and replace <db_password> with your actual password.');
  console.log('📄 Current .env location:', envPath);
} else {
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file created successfully!');
  console.log('📝 IMPORTANT: Edit .env file and replace <db_password> with your actual MongoDB Atlas password');
  console.log('📄 File location:', envPath);
}

console.log('\n📋 Next steps:');
console.log('1. Open .env file');
console.log('2. Replace <db_password> with your MongoDB Atlas password');
console.log('3. If password has special characters, URL-encode them');
console.log('4. Run: npm run dev');
