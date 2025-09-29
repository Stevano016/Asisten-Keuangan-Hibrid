import api from './base';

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

export default financialGoalAPI;