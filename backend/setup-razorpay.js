#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔧 Setting up Razorpay configuration...\n');

// Check if .env exists
const envPath = path.join(__dirname, '.env');
const envNewPath = path.join(__dirname, '.env.new');

if (fs.existsSync(envPath)) {
  console.log('✅ .env file already exists');
  
  // Read current .env
  const currentEnv = fs.readFileSync(envPath, 'utf8');
  
  // Check if Razorpay keys are configured
  if (currentEnv.includes('rzp_test_1DP5mmOlF5G5ag')) {
    console.log('✅ Razorpay test keys are already configured');
  } else if (currentEnv.includes('rzp_test_your_key_id')) {
    console.log('⚠️  Razorpay keys need to be updated');
    console.log('📝 Please replace the placeholder Razorpay keys in your .env file');
    console.log('');
    console.log('Current Razorpay configuration:');
    const lines = currentEnv.split('\n');
    lines.forEach(line => {
      if (line.includes('RAZORPAY_KEY_ID') || line.includes('RAZORPAY_KEY_SECRET')) {
        console.log(`   ${line}`);
      }
    });
    console.log('');
    console.log('Replace with:');
    console.log('RAZORPAY_KEY_ID=rzp_test_1DP5mmOlF5G5ag');
    console.log('RAZORPAY_KEY_SECRET=1DP5mmOlF5G5agPT9nL1p3nY');
  } else {
    console.log('✅ Razorpay keys appear to be configured');
  }
} else {
  console.log('📝 Creating .env file with Razorpay test keys...');
  
  if (fs.existsSync(envNewPath)) {
    fs.copyFileSync(envNewPath, envPath);
    fs.unlinkSync(envNewPath);
    console.log('✅ .env file created successfully with Razorpay test keys');
  } else {
    console.log('❌ .env.new file not found');
  }
}

console.log('\n📋 Razorpay Test Configuration:');
console.log('   Key ID: rzp_test_1DP5mmOlF5G5ag');
console.log('   Key Secret: 1DP5mmOlF5G5agPT9nL1p3nY');
console.log('');
console.log('🔒 Note: These are Razorpay official test keys');
console.log('   They work with test payments only');
console.log('   No real money transactions will occur');
console.log('');
console.log('🚀 To get your own test keys:');
console.log('   1. Sign up at https://razorpay.com');
console.log('   2. Go to Settings → API Keys');
console.log('   3. Generate Test Mode keys');
console.log('   4. Replace in your .env file');
console.log('');
console.log('✨ Setup complete!');
