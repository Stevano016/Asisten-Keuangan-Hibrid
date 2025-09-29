import api from './base';

// Budget API functions
export const budgetAPI = {
  // Get all budgets with optional filters
  getBudgets: (params) => api.get('/budgets', { params }),
  
  // Get a specific budget
  getBudget: (id) => api.get(`/budgets/${id}`),
  
  // Create a new budget
  createBudget: (budgetData) => api.post('/budgets', budgetData),
  
  // Update a budget
  updateBudget: (id, budgetData) => api.put(`/budgets/${id}`, budgetData),
  
  // Delete a budget
  deleteBudget: (id) => api.delete(`/budgets/${id}`),
};

export default budgetAPI;