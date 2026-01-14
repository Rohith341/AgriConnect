# Troubleshooting Guide

## MongoDB Authentication Failed

### Error: `bad auth : authentication failed`

This means your MongoDB Atlas password is incorrect or not properly set in the `.env` file.

### Solution Steps:

1. **Check your `.env` file** in the `backend` directory
2. **Verify the password** - Make sure you replaced `<db_password>` with your actual password
3. **URL-encode special characters** if your password contains:
   - `@` → `%40`
   - `#` → `%23`
   - `%` → `%25`
   - `/` → `%2F`
   - `:` → `%3A`

### Example:

If your password is `MyPass@123#`, the connection string should be:
```
MONGODB_URI=mongodb+srv://vegkart_db:MyPass%40123%23@vegkart-cluster.lr8fbph.mongodb.net/vegkart?retryWrites=true&w=majority&appName=vegkart-cluster
```

### Verify MongoDB Atlas:

1. Go to MongoDB Atlas Dashboard
2. Click "Database Access" in the left sidebar
3. Verify user `vegkart_db` exists
4. Click "Edit" and reset password if needed
5. Make sure the user has "Read and write to any database" permissions

### Check Network Access:

1. Go to "Network Access" in MongoDB Atlas
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development) or add your IP
4. Wait a few minutes for changes to propagate

### Test Connection:

After updating `.env`, restart the server:
```bash
npm run dev
```

You should see:
```
✅ Connected to MongoDB Atlas
🚀 VegKart backend running on port 4000
```

## Duplicate Index Warnings

These are warnings, not errors. They occur because Mongoose creates indexes automatically for `unique: true` fields, and we're also explicitly creating indexes.

**Status:** Fixed in code - duplicate index definitions removed.

The warnings won't affect functionality, but they're now resolved.
