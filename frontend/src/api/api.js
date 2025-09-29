import axios from 'axios';

// Create an axios instance with base configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['x-auth-token'] = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token might be expired, redirect to login
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// User API functions
export const userAPI = {
  // Register a new user
  register: (userData) => api.post('/users/register', userData),
  
  // Login user
  login: (credentials) => api.post('/users/login', credentials),
  
  // Logout user
  logout: () => api.post('/users/logout'),
  
  // Get user profile
  getProfile: () => api.get('/users/profile'),
  
  // Update user profile
  updateProfile: (profileData) => api.put('/users/profile', profileData),
  
  // Get all users (admin only)
  getAllUsers: () => api.get('/users'),
};

// Transaction API functions
export const transactionAPI = {
  // Get all transactions with optional filters
  getTransactions: (params) => api.get('/transactions', { params }),
  
  // Get a specific transaction
  getTransaction: (id) => api.get(`/transactions/${id}`),
  
  // Create a new transaction
  createTransaction: (transactionData) => api.post('/transactions', transactionData),
  
  // Update a transaction
  updateTransaction: (id, transactionData) => api.put(`/transactions/${id}`, transactionData),
  
  // Delete a transaction
  deleteTransaction: (id) => api.delete(`/transactions/${id}`),
  
  // Get transaction summary
  getTransactionSummary: (params) => api.get('/transactions/summary', { params }),
};

// Financial Goals API functions
export const financialGoalAPI = {
  // Get all financial goals with optional filters
  getFinancialGoals: (params) => api.get('/financial-goals', { params }),
  
  // Get a specific financial goal
  getFinancialGoal: (id) => api.get(`/financial-goals/${id}`),
  
  // Create a new financial goal
  createFinancialGoal: (goalData) => api.post('/financial-goals', goalData),
  
  // Update a financial goal
  updateFinancialGoal: (id, goalData) => api.put(`/financial-goals/${id}`, goalData),
  
  // Delete a financial goal
  deleteFinancialGoal: (id) => api.delete(`/financial-goals/${id}`),
  
  // Get financial goals summary
  getFinancialGoalsSummary: () => api.get('/financial-goals/summary'),
};

// Reports API functions
export const reportAPI = {
  // Get transaction reports
  getTransactionReport: (params) => api.get('/reports/transactions', { params }),
  
  // Get financial goals report
  getFinancialGoalsReport: () => api.get('/reports/financial-goals'),
};

export default api;