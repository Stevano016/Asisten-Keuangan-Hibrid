import api from './base';

// User API functions
export const userAPI = {
  // Register a new user
  register: (userData) => api.post('/users/register', userData),
  
  // Login user
  login: (credentials) => api.post('/users/login', credentials),
  
  // Get user profile
  getProfile: () => api.get('/users/profile'),
  
  // Update user profile
  updateProfile: (profileData) => api.put('/users/profile', profileData),
  
  // Get all users (admin only)
  getAllUsers: () => api.get('/users'),
};

export default userAPI;