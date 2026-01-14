# MongoDB Connection String Format

## ❌ WRONG Format (Missing Database Name)

```
mongodb+srv://vegkart_db:password@vegkart-cluster.lr8fbph.mongodb.net/?appName=vegkart-cluster
```

**Problem:** Missing `/vegkart` database name before the `?`

## ✅ CORRECT Format

```
mongodb+srv://vegkart_db:password@vegkart-cluster.lr8fbph.mongodb.net/vegkart?retryWrites=true&w=majority&appName=vegkart-cluster
```

**Key Points:**
1. ✅ Has `/vegkart` (database name) before `?`
2. ✅ Has `retryWrites=true&w=majority` parameters
3. ✅ Has `appName=vegkart-cluster` parameter

## Your .env File Should Look Like:

```env
PORT=4000
NODE_ENV=development

MONGODB_URI=mongodb+srv://vegkart_db:YOUR_ACTUAL_PASSWORD@vegkart-cluster.lr8fbph.mongodb.net/vegkart?retryWrites=true&w=majority&appName=vegkart-cluster

JWT_SECRET=vegkart-super-secret-jwt-key-change-in-production-min-32-chars-long
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
```

## Common Mistakes:

### Mistake 1: Missing Database Name
```
❌ ...mongodb.net/?appName=...
✅ ...mongodb.net/vegkart?retryWrites=true&w=majority&appName=...
```

### Mistake 2: Password Placeholder Not Replaced
```
❌ ...vegkart_db:<db_password>@...
✅ ...vegkart_db:actualpassword123@...
```

### Mistake 3: Special Characters Not Encoded
```
❌ Password: Pass@123#
✅ Encoded: Pass%40123%23
```

### Mistake 4: Missing Query Parameters
```
❌ ...mongodb.net/vegkart?appName=...
✅ ...mongodb.net/vegkart?retryWrites=true&w=majority&appName=...
```

## Quick Fix Steps:

1. **Open** `backend/.env` file
2. **Find** line starting with `MONGODB_URI=`
3. **Ensure** it has this exact format:
   ```
   mongodb+srv://vegkart_db:PASSWORD@vegkart-cluster.lr8fbph.mongodb.net/vegkart?retryWrites=true&w=majority&appName=vegkart-cluster
   ```
4. **Replace** `PASSWORD` with your actual password (URL-encode if needed)
5. **Save** the file
6. **Test**: Run `node test-connection.js`
