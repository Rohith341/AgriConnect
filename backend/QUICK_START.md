# Quick Start Guide

## ✅ .env File Created!

The `.env` file has been created in the `backend` directory.

## 🔐 Next Step: Add Your MongoDB Password

1. **Open** `backend/.env` file
2. **Find** this line:
   ```
   MONGODB_URI=mongodb+srv://vegkart_db:<db_password>@vegkart-cluster.lr8fbph.mongodb.net/vegkart?retryWrites=true&w=majority&appName=vegkart-cluster
   ```
3. **Replace** `<db_password>` with your actual MongoDB Atlas password

### Example:
If your password is `MyPassword123`, change it to:
```
MONGODB_URI=mongodb+srv://vegkart_db:MyPassword123@vegkart-cluster.lr8fbph.mongodb.net/vegkart?retryWrites=true&w=majority&appName=vegkart-cluster
```

### ⚠️ Special Characters in Password?
If your password contains special characters, URL-encode them:
- `@` → `%40`
- `#` → `%23`
- `%` → `%25`
- `/` → `%2F`
- `:` → `%3A`

**Example:** If password is `Pass@123#`, use `Pass%40123%23`

## 🚀 Start the Backend

After updating the password, run:

```bash
cd backend
npm run dev
```

You should see:
```
✅ Connected to MongoDB Atlas
🚀 VegKart backend running on port 4000
📡 Health check: http://localhost:4000/health
🔗 API base: http://localhost:4000/api
```

## 🧪 Test the Connection

Open in browser or use curl:
```
http://localhost:4000/health
```

Expected response:
```json
{
  "status": "ok",
  "service": "vegkart-backend",
  "timestamp": "2024-..."
}
```

## 📋 MongoDB Atlas Checklist

Before starting, ensure:
- ✅ MongoDB Atlas cluster is running
- ✅ Database user `vegkart_db` exists
- ✅ Your IP address is whitelisted in MongoDB Atlas Network Access
- ✅ Password is correct

## 🆘 Troubleshooting

### Connection Failed?
1. Check password in `.env` file
2. Verify IP is whitelisted in MongoDB Atlas
3. Check internet connection
4. Ensure cluster is running

### Still Having Issues?
Check `CONNECTION_SETUP.md` for detailed troubleshooting guide.
