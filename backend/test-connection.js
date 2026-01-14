// Test MongoDB Atlas connection
// Run: node test-connection.js

require('dotenv').config()
const mongoose = require('mongoose')

const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI not found in .env file')
  process.exit(1)
}

console.log('🔍 Testing MongoDB Atlas connection...')
console.log('📋 Connection string format check:')

// Check if password placeholder exists
if (MONGODB_URI.includes('<db_password>')) {
  console.error('❌ ERROR: <db_password> placeholder not replaced!')
  console.error('💡 Replace <db_password> with your actual MongoDB Atlas password in .env file')
  process.exit(1)
}

// Check connection string format
const uriPattern = /mongodb\+srv:\/\/[^:]+:[^@]+@[^/]+\//
if (!uriPattern.test(MONGODB_URI)) {
  console.warn('⚠️  Connection string format might be incorrect')
}

// Extract parts for debugging (without showing password)
const uriMatch = MONGODB_URI.match(/mongodb\+srv:\/\/([^:]+):([^@]+)@([^/]+)\/([^?]+)/)
if (uriMatch) {
  const [, username, password, cluster, database] = uriMatch
  console.log(`   Username: ${username}`)
  console.log(`   Password: ${password.length > 0 ? '***' + password.slice(-2) : 'MISSING!'}`)
  console.log(`   Cluster: ${cluster}`)
  console.log(`   Database: ${database}`)
} else {
  console.warn('⚠️  Could not parse connection string')
}

console.log('\n🔄 Attempting connection...')

mongoose
  .connect(MONGODB_URI, {
    serverSelectionTimeoutMS: 5000,
  })
  .then(() => {
    console.log('✅ Successfully connected to MongoDB Atlas!')
    console.log('✅ Connection test passed')
    mongoose.connection.close()
    process.exit(0)
  })
  .catch((err) => {
    console.error('\n❌ Connection failed!')
    console.error('Error:', err.message)
    
    if (err.message.includes('authentication failed') || err.message.includes('bad auth')) {
      console.error('\n🔐 Authentication Error:')
      console.error('   - Check if password is correct')
      console.error('   - Verify username "vegkart_db" exists in MongoDB Atlas')
      console.error('   - If password has special characters, URL-encode them:')
      console.error('     @ = %40, # = %23, % = %25, / = %2F, : = %3A')
    } else if (err.message.includes('ENOTFOUND') || err.message.includes('getaddrinfo')) {
      console.error('\n🌐 Network Error:')
      console.error('   - Check your internet connection')
      console.error('   - Verify cluster name is correct')
    } else if (err.message.includes('timeout')) {
      console.error('\n⏱️  Timeout Error:')
      console.error('   - Check if your IP is whitelisted in MongoDB Atlas')
      console.error('   - Go to Network Access in MongoDB Atlas dashboard')
      console.error('   - Add your IP or click "Allow Access from Anywhere"')
    }
    
    process.exit(1)
  })
