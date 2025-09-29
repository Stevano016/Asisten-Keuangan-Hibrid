import api from './base';

// Reports API functions
export const reportAPI = {
  // Get transaction reports
  getTransactionReport: (params) => api.get('/reports/transactions', { params }),
  
  // Get financial goals report
  getFinancialGoalsReport: () => api.get('/reports/financial-goals'),
};

export default reportAPI;