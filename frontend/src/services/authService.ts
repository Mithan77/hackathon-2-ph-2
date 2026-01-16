import axios, { AxiosResponse } from 'axios';

// Get the API base URL from environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api';

// Create an axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Types for auth responses
interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  access_token: string;
  token_type: string;
}

interface RegisterRequest {
  email: string;
  password: string;
}

interface RegisterResponse {
  id: string;
  email: string;
  created_at: string;
  updated_at: string;
  is_active: boolean;
}

// Store token in localStorage
const setAuthToken = (token: string | null) => {
  if (typeof window !== 'undefined') {
    if (token) {
      localStorage.setItem('token', token);
      // Set default authorization header
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      localStorage.removeItem('token');
      delete apiClient.defaults.headers.common['Authorization'];
    }
  }
};

// Get token from localStorage
const getAuthToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
};

// Add token to headers if available
if (getAuthToken()) {
  apiClient.defaults.headers.common['Authorization'] = `Bearer ${getAuthToken()}`;
}

// Login function
const login = async (credentials: LoginRequest): Promise<AxiosResponse<LoginResponse>> => {
  try {
    const response = await apiClient.post<LoginResponse>('/auth/login', credentials);

    // Store the token
    if (response.data.access_token) {
      setAuthToken(response.data.access_token);
    }

    return response;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

// Register function
const register = async (userData: RegisterRequest): Promise<AxiosResponse<RegisterResponse>> => {
  try {
    const response = await apiClient.post<RegisterResponse>('/auth/register', userData);
    return response;
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
};

// Logout function
const logout = () => {
  setAuthToken(null);
};

// Check if user is authenticated
const isAuthenticated = (): boolean => {
  const token = getAuthToken();
  // In a real app, you might want to decode the JWT to check expiration
  return !!token;
};

export {
  login,
  register,
  logout,
  isAuthenticated,
  setAuthToken,
  getAuthToken,
  apiClient
};