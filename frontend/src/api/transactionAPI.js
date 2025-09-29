import api from './base';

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

export default transactionAPI;