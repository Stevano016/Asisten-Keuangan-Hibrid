// Simple test for dashboard endpoints
// This is just to verify the endpoints are working correctly

const axios = require('axios');

// Replace with your actual JWT token for testing
const token = 'your_jwt_token_here';

const testDashboardEndpoints = async () => {
  try {
    console.log('Testing Dashboard Summary Endpoint...');
    const summaryResponse = await axios.get('http://localhost:5000/api/dashboard/summary', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    console.log('Dashboard Summary Response:', summaryResponse.data);

    console.log('\nTesting Dashboard Charts Endpoint...');
    const chartsResponse = await axios.get('http://localhost:5000/api/dashboard/charts', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    console.log('Dashboard Charts Response:', chartsResponse.data);

  } catch (error) {
    console.error('Error testing dashboard endpoints:', error.response?.data || error.message);
  }
};

// Run test if this file is executed directly
if (require.main === module) {
  testDashboardEndpoints();
}

module.exports = {
  testDashboardEndpoints
};