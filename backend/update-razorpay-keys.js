#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔧 Updating Razorpay configuration with your test keys...\n');

const envPath = path.join(__dirname, '.env');
const envUpdatedPath = path.join(__dirname, '.env.updated');

if (fs.existsSync(envUpdatedPath)) {
  // Read the new configuration
  const newConfig = fs.readFileSync(envUpdatedPath, 'utf8');
  
  // Backup existing .env if it exists
  if (fs.existsSync(envPath)) {
    const backupPath = path.join(__dirname, '.env.backup');
    fs.copyFileSync(envPath, backupPath);
    console.log('✅ Backed up existing .env to .env.backup');
  }
  
  // Write the new configuration
  fs.writeFileSync(envPath, newConfig);
  fs.unlinkSync(envUpdatedPath);
  
  console.log('✅ Updated .env with your Razorpay test keys');
  console.log('');
  console.log('🔑 New Configuration:');
  console.log('   Key ID: rzp_test_S8StlVmjE9X7Ux');
  console.log('   Key Secret: s7NNk5ji1eSp8Ph9xOanduM0');
  console.log('');
  console.log('🚀 Your Razorpay integration is ready!');
  console.log('📝 Restart your backend server to apply changes');
} else {
  console.log('❌ .env.updated file not found');
}
