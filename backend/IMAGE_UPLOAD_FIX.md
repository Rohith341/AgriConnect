# Image Upload Fix - Large Entity Error

## ✅ Problem Fixed
The "large entity" error for product image uploads has been resolved!

## 🔧 Changes Made

### 1. **Increased File Size Limits**
- **Multer Limit**: Increased from 5MB to 10MB
- **Field Size**: Added 10MB field size limit
- **Body Parser**: Increased Express JSON and URL-encoded limits to 10MB

### 2. **Added Upload Routes**
- **Route**: `/api/upload` for image uploads
- **Static Serving**: `/uploads` directory now serves uploaded files
- **File Types**: Supports jpeg, jpg, png, gif, webp

### 3. **Enhanced Configuration**
```javascript
// Multer Configuration
export const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
    fieldSize: 10 * 1024 * 1024, // 10MB field size
    files: 1, // Limit to 1 file per upload
  },
  fileFilter,
})

// Express Body Parser
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))
```

## 🚀 How to Upload Product Images

### 1. **Upload Endpoint**
```
POST /api/upload/image
Content-Type: multipart/form-data
Authorization: Bearer <token>
```

### 2. **Request Format**
```javascript
const formData = new FormData();
formData.append('image', fileObject);

const response = await fetch('/api/upload/image', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`
  },
  body: formData
});
```

### 3. **Response Format**
```json
{
  "success": true,
  "message": "Image uploaded successfully",
  "imageUrl": "/uploads/filename-1234567890.jpg"
}
```

## 📁 File Storage

### **Upload Directory**
- **Path**: `backend/uploads/`
- **URL Access**: `http://localhost:4000/uploads/filename.jpg`
- **Auto-created**: Directory created automatically if not exists

### **File Naming**
- **Format**: `originalname-timestamp-random.extension`
- **Example**: `tomato-1704123456789-123456789.jpg`
- **Unique**: Prevents filename conflicts

## 🎯 Supported File Types

- **JPEG**: `.jpeg`, `.jpg`
- **PNG**: `.png`
- **GIF**: `.gif`
- **WebP**: `.webp`

## 🔒 Security Features

- **File Filter**: Only image files allowed
- **Size Limit**: Maximum 10MB per file
- **Authentication**: Requires valid JWT token
- **Unique Names**: Prevents overwriting files

## 🧪 Testing the Upload

### **Frontend Integration**
```javascript
// Example upload function
const uploadProductImage = async (file) => {
  const formData = new FormData();
  formData.append('image', file);
  
  try {
    const response = await api.post('/upload/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    
    return response.data.imageUrl; // Returns the image URL
  } catch (error) {
    console.error('Upload failed:', error);
  }
};
```

### **Test with Postman**
1. **Method**: POST
2. **URL**: `http://localhost:4000/api/upload/image`
3. **Headers**: 
   - `Authorization: Bearer <your-jwt-token>`
4. **Body**: 
   - Type: `form-data`
   - Key: `image`
   - Value: Select image file

## 🐛 Troubleshooting

### **"Large Entity" Error**
- ✅ **Fixed**: Increased limits to 10MB
- ✅ **Solution**: Both multer and body parser limits updated

### **File Not Found**
- ✅ **Fixed**: Added static file serving
- ✅ **URL**: `http://localhost:4000/uploads/filename.jpg`

### **Upload Fails**
- Check file size (max 10MB)
- Verify file type (images only)
- Ensure authentication token is valid
- Check backend logs for errors

## 📊 Current Limits

| Setting | Previous | New |
|----------|----------|-----|
| File Size | 5MB | 10MB |
| Field Size | Default | 10MB |
| JSON Body | Default | 10MB |
| URL Encoded | Default | 10MB |

---

**✨ Your image upload system is now ready!**
**📸 Upload images up to 10MB in size**
**🔒 Secure and validated file handling**
