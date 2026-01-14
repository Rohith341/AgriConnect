import axios, { AxiosError } from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || 'http://localhost:4000'

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`, // ✅ This adds /api prefix
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
})

// Add JWT token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('vegkart_token') // ✅ Use consistent key
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.code === 'ECONNABORTED') {
      console.error('Request timeout - backend may be slow or not responding')
      return Promise.reject(new Error('Request timeout. Please check if backend is running.'))
    }
    
    if (error.code === 'ERR_NETWORK' || !error.response) {
      console.error('Network error - cannot connect to backend')
      return Promise.reject(new Error('Cannot connect to backend server. Make sure the backend is running on port 4000.'))
    }

    // Handle backend error responses
    const message = (error.response?.data as any)?.message || error.message || 'An error occurred'
    return Promise.reject(new Error(message))
  }
)

export default api
