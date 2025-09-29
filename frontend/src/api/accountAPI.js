import api from './base';

// Accounts API functions
export const accountAPI = {
  // Get all accounts with optional filters
  getAccounts: (params) => api.get('/accounts', { params }),
  
  // Get a specific account
  getAccount: (id) => api.get(`/accounts/${id}`),
  
  // Create a new account
  createAccount: (accountData) => api.post('/accounts', accountData),
  
  // Update an account
  updateAccount: (id, accountData) => api.put(`/accounts/${id}`, accountData),
  
  // Delete an account
  deleteAccount: (id) => api.delete(`/accounts/${id}`),
  
  // Toggle account status (active/inactive)
  toggleAccountStatus: (id) => api.put(`/accounts/${id}/toggle-status`),
};

export default accountAPI;