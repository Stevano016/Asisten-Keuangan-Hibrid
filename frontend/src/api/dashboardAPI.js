import api from './base';

const dashboardAPI = {
  // Get dashboard summary data
  getDashboardSummary: async () => {
    const response = await api.get('/dashboard/summary');
    return response.data;
  },

  // Get dashboard charts data
  getDashboardCharts: async () => {
    const response = await api.get('/dashboard/charts');
    return response.data;
  },

  // Get financial recommendations
  getFinancialRecommendations: async () => {
    const response = await api.get('/dashboard/recommendations');
    return response.data;
  }
};

export default dashboardAPI;