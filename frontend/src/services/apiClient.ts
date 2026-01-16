import axios, { AxiosResponse } from 'axios';
import { toast } from 'react-toastify';
import { register } from '../services/authService';

// Get the API base URL from environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api';

// Create an axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Request interceptor to attach JWT token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('better-auth-token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
// Response interceptor to handle errors and show notifications
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle different types of errors
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      
      // Construct user-friendly error message
      let errorMessage = 'An error occurred';
      
      if (data && data.detail) {
        errorMessage = data.detail;
      } else if (status === 401) {
        errorMessage = 'Session expired. Please log in again.';
        // Redirect to login page after a short delay
        setTimeout(() => {
          localStorage.removeItem('better-auth-token');
          window.location.href = '/login';
        }, 1500);
      } else if (status === 403) {
        errorMessage = 'Access denied. You do not have permission to perform this action.';
      } else if (status === 404) {
        errorMessage = 'The requested resource was not found.';
      } else if (status === 500) {
        errorMessage = 'Server error. Please try again later.';
      }
      
      // Show error message to user
      toast.error(errorMessage);
    } else if (error.request) {
      // Request was made but no response received
      const errorMessage = 'Network error. Please check your connection and try again.';
      toast.error(errorMessage);
    } else {
      // Something else happened
      const errorMessage = error.message || 'An unexpected error occurred';
      toast.error(errorMessage);
    }
    
    return Promise.reject(error);
  }
);

export default apiClient;