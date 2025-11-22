import axios from 'axios';

// 1. Create the instance
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Your Node Server
});

// 2. Add a "Request Interceptor"
// This runs BEFORE every request is sent
api.interceptors.request.use(
  (config) => {
    // Check if there is a token in the browser's storage
    const token = localStorage.getItem('token');
    if (token) {
      // Attach it to the header: Authorization: Bearer <token>
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;