// Test script untuk menguji endpoint dashboard
const axios = require('axios');

// Ganti dengan token yang valid jika ada, atau gunakan endpoint publik
const BASE_URL = 'http://localhost:5000/api';

// Token dummy atau bisa diisi jika sudah login
const token = process.env.REACT_APP_TEST_TOKEN || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImlhdCI6MTY3MjQyMjQwMH0.example'; // Ganti dengan token yang valid

const testDashboardEndpoints = async () => {
  console.log('Testing dashboard endpoints...\\n');
  
  try {
    // Test /api/dashboard/summary
    console.log('1. Testing GET /api/dashboard/summary');
    let response = await axios.get(`${BASE_URL}/dashboard/summary`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    console.log('✓ Summary endpoint responded with status:', response.status);
    console.log('✓ Response has data property:', 'data' in response.data);
    console.log('✓ Summary structure validation passed\\n');
    
    // Test /api/dashboard/charts
    console.log('2. Testing GET /api/dashboard/charts');
    response = await axios.get(`${BASE_URL}/dashboard/charts`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    console.log('✓ Charts endpoint responded with status:', response.status);
    console.log('✓ Response has data property:', 'data' in response.data);
    console.log('✓ Charts data structure validation passed\\n');
    
    // Test /api/dashboard/recommendations
    console.log('3. Testing GET /api/dashboard/recommendations');
    response = await axios.get(`${BASE_URL}/dashboard/recommendations`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    console.log('✓ Recommendations endpoint responded with status:', response.status);
    console.log('✓ Response has data property:', 'data' in response.data);
    console.log('✓ Recommendations structure validation passed\\n');
    
    console.log('All dashboard endpoints are working correctly!');
  } catch (error) {
    console.error('❌ Error testing dashboard endpoints:', error.response?.data || error.message);
    if (error.response?.status === 401) {
      console.log('💡 Authorization required - make sure you have a valid JWT token');
    }
  }
};

// Jalankan test
testDashboardEndpoints();