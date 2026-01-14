# MongoDB Atlas Connection Setup

## Your Connection String

```
mongodb+srv://vegkart_db:<db_password>@vegkart-cluster.lr8fbph.mongodb.net/?appName=vegkart-cluster
```

## Steps to Complete Setup

### 1. Create `.env` File

Create a file named `.env` in the `backend` directory with the following content:

```env
PORT=4000
NODE_ENV=development

# MongoDB Atlas Connection
# IMPORTANT: Replace <db_password> with your actual MongoDB Atlas database password
MONGODB_URI=mongodb+srv://vegkart_db:YOUR_PASSWORD_HERE@vegkart-cluster.lr8fbph.mongodb.net/vegkart?retryWrites=true&w=majority&appName=vegkart-cluster

# JWT Configuration
JWT_SECRET=vegkart-super-secret-jwt-key-change-in-production-min-32-chars-long
JWT_EXPIRES_IN=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:5173
```

### 2. Replace Password

In the `.env` file, replace `YOUR_PASSWORD_HERE` with your actual MongoDB Atlas database password.

**Important Notes:**
- If your password contains special characters like `@`, `#`, `%`, etc., you need to URL-encode them:
  - `@` becomes `%40`
  - `#` becomes `%23`
  - `%` becomes `%25`
  - `/` becomes `%2F`
  - `:` becomes `%3A`

### 3. Verify Connection String Format

Your final connection string should look like:
```
mongodb+srv://vegkart_db:actualpassword123@vegkart-cluster.lr8fbph.mongodb.net/vegkart?retryWrites=true&w=majority&appName=vegkart-cluster
```

### 4. Start the Backend

```bash
cd backend
npm run dev
```

You should see:
```
✅ Connected to MongoDB Atlas
🚀 VegKart backend running on port 4000
```

### 5. Test Connection

Open your browser or use curl:
```bash
curl http://localhost:4000/health
```

Expected response:
```json
{
  "status": "ok",
  "service": "vegkart-backend",
  "timestamp": "2024-..."
}
```

## Troubleshooting

### Connection Error: Authentication failed
- Double-check your password in the `.env` file
- Ensure password is URL-encoded if it contains special characters
- Verify the username `vegkart_db` is correct

### Connection Error: IP not whitelisted
1. Go to MongoDB Atlas Dashboard
2. Click "Network Access" in the left sidebar
3. Click "Add IP Address"
4. Click "Allow Access from Anywhere" (for development) or add your specific IP
5. Wait a few minutes for changes to propagate

### Connection Error: Timeout
- Check your internet connection
- Verify MongoDB Atlas cluster is running
- Check firewall settings

### Database Name
The connection string includes `/vegkart` as the database name. If you want a different name, change it in the connection string.

## Security Notes

1. **Never commit `.env` file to Git** - It's already in `.gitignore`
2. **Use strong JWT_SECRET** - Change the default value in production
3. **Restrict IP Access** - In production, only allow specific IPs in MongoDB Atlas
4. **Use Environment Variables** - In production, use your hosting platform's environment variables instead of `.env` file
