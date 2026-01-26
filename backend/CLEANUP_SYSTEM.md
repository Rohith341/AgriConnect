# Database Cleanup System

This system automatically cleans up the database by:
1. **Deleting inactive customer accounts** - Customers with no orders in the last 30 days
2. **Deleting old delivered orders** - Orders that were delivered more than 1 week ago

## How It Works

### Automatic Cleanup
- Runs **daily at 2:00 AM** automatically
- Uses `node-cron` to schedule the cleanup tasks
- Logs all cleanup activities to the console

### Manual Cleanup
You can manually trigger cleanup by calling the API endpoint:

```bash
POST /api/cleanup/run?secret=your-cleanup-secret
```

Or with a POST body:
```json
{
  "secret": "your-cleanup-secret"
}
```

## Configuration

Add to your `.env` file:
```env
CLEANUP_SECRET=your-secret-key-here-change-in-production
```

If `CLEANUP_SECRET` is not set, it defaults to `dev-cleanup-secret-change-in-production` (for development only).

## Cleanup Rules

### Inactive Customer Deletion
- **Condition**: Customer has no orders in the last 30 days
- **Action**: 
  - Deletes all orders associated with the customer
  - Deletes the customer account
- **Note**: New customers (created less than 30 days ago) with no orders are also deleted

### Old Order Deletion
- **Condition**: Order status is `DELIVERED` and was updated more than 7 days ago
- **Action**: Deletes the order from the database
- **Note**: Uses `updatedAt` timestamp as proxy for delivery date

## Safety Features

1. **Error Handling**: Each cleanup operation is wrapped in try-catch to prevent one failure from stopping the entire process
2. **Logging**: All cleanup activities are logged for monitoring
3. **Batch Processing**: Processes customers one at a time to avoid memory issues

## Monitoring

Check your server logs for cleanup activity:
- `🧹 Starting cleanup tasks...` - Cleanup started
- `📋 Checking for inactive customers...` - Customer cleanup in progress
- `📦 Checking for old delivered orders...` - Order cleanup in progress
- `✅ Cleanup completed` - Cleanup finished successfully
- `❌ Cleanup failed` - Error occurred

## Customization

To change the cleanup schedule, modify the cron expression in `src/index.ts`:

```typescript
// Current: Daily at 2:00 AM
cron.schedule('0 2 * * *', async () => { ... })

// Examples:
// Every 6 hours: '0 */6 * * *'
// Every Monday at 3 AM: '0 3 * * 1'
// Every day at midnight: '0 0 * * *'
```

To change the time periods (30 days for customers, 7 days for orders), modify the constants in `src/services/cleanupService.ts`.

## Testing

To test the cleanup manually:

```bash
# Using curl
curl -X POST "http://localhost:4000/api/cleanup/run?secret=dev-cleanup-secret-change-in-production"

# Using the default secret in development
curl -X POST "http://localhost:4000/api/cleanup/run?secret=dev-cleanup-secret-change-in-production"
```

## Important Notes

⚠️ **This is a destructive operation** - Deleted data cannot be recovered!

- Make sure you have database backups before running cleanup in production
- Test thoroughly in a development environment first
- Consider adding a soft-delete mechanism if you need to recover deleted data
- Monitor the cleanup logs to ensure it's working as expected
