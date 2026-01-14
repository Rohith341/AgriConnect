# Fix MongoDB Atlas Connection

## Quick Diagnosis

Run this command to test your connection:
```bash
cd backend
node test-connection.js
```

This will show you exactly what's wrong with your connection string.

## Common Issues & Fixes

### 1. Password Placeholder Not Replaced

**Error:** Connection string contains `<db_password>`

**Fix:** 
- Open `backend/.env`
- Find: `MONGODB_URI=mongodb+srv://vegkart_db:<db_password>@...`
- Replace `<db_password>` with your actual password

### 2. Special Characters in Password

**Error:** Authentication fails even with correct password

**Fix:** URL-encode special characters:
- `@` → `%40`
- `#` → `%23`
- `%` → `%25`
- `/` → `%2F`
- `:` → `%3A`
- `+` → `%2B`
- `=` → `%3D`

**Example:**
- Password: `MyPass@123#`
- Encoded: `MyPass%40123%23`
- Connection string: `mongodb+srv://vegkart_db:MyPass%40123%23@vegkart-cluster...`

### 3. Database Name Missing

**Current format:**
```
mongodb+srv://vegkart_db:password@vegkart-cluster.lr8fbph.mongodb.net/?appName=vegkart-cluster
```

**Should be:**
```
mongodb+srv://vegkart_db:password@vegkart-cluster.lr8fbph.mongodb.net/vegkart?retryWrites=true&w=majority&appName=vegkart-cluster
```

Notice `/vegkart` before the `?` - this is the database name.

### 4. IP Not Whitelisted

**Error:** Connection timeout

**Fix:**
1. Go to MongoDB Atlas Dashboard
2. Click "Network Access" (left sidebar)
3. Click "Add IP Address"
4. Click "Allow Access from Anywhere" (for development)
5. Wait 2-3 minutes for changes to propagate

### 5. Wrong Username or Password

**Fix:**
1. Go to MongoDB Atlas Dashboard
2. Click "Database Access" (left sidebar)
3. Find user `vegkart_db`
4. Click "Edit" → "Edit Password"
5. Set new password
6. Update `.env` file with new password

## Correct .env Format

```env
MONGODB_URI=mongodb+srv://vegkart_db:YOUR_PASSWORD_HERE@vegkart-cluster.lr8fbph.mongodb.net/vegkart?retryWrites=true&w=majority&appName=vegkart-cluster
```

**Important:**
- Replace `YOUR_PASSWORD_HERE` with actual password
- URL-encode special characters
- Include `/vegkart` as database name
- Keep all query parameters (`?retryWrites=true&w=majority&appName=vegkart-cluster`)

## Step-by-Step Fix

1. **Open** `backend/.env` file
2. **Find** the `MONGODB_URI` line
3. **Check** if it has `<db_password>` - if yes, replace it
4. **Check** if password has special characters - if yes, encode them
5. **Verify** database name `/vegkart` is present
6. **Save** the file
7. **Test** connection: `node test-connection.js`
8. **Start** server: `npm run dev`

## Still Not Working?

1. Run `node test-connection.js` and share the output
2. Check MongoDB Atlas dashboard:
   - Is cluster running? (green status)
   - Is user `vegkart_db` active?
   - Is your IP whitelisted?
3. Try creating a new database user with a simple password (no special chars)
