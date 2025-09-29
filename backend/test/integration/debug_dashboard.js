// Script untuk debug endpoint dashboard
const axios = require('axios');

// Token dummy, ganti dengan token yang valid setelah login
const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImlhdCI6MTY3MjQyMjQwMH0.example'; // Ganti ini dengan token valid

async function debugDashboard() {
  console.log('🔍 Debugging dashboard endpoints...\n');
  
  const BASE_URL = 'http://localhost:5000/api';
  
  // Coba login dulu untuk mendapatkan token real
  try {
    const loginResponse = await axios.post(`${BASE_URL}/users/login`, {
      email: 'test.dashboard@example.com', // Ganti dengan akun Anda
      password: 'password123'
    });
    
    const realToken = loginResponse.data.data.token;
    console.log('✅ Login successful, using real token\n');
    
    const headers = {
      'x-auth-token': realToken,
      'Content-Type': 'application/json'
    };
    
    // Test endpoint dashboard summary
    console.log('📋 Testing /api/dashboard/summary');
    try {
      const summaryResponse = await axios.get(`${BASE_URL}/dashboard/summary`, { headers });
      console.log('✅ Status:', summaryResponse.status);
      console.log('✅ Summary data:', JSON.stringify(summaryResponse.data, null, 2));
    } catch (error) {
      console.log('❌ Summary endpoint error:', error.response?.data || error.message);
    }
    
    // Test endpoint dashboard charts
    console.log('\n📊 Testing /api/dashboard/charts');
    try {
      const chartsResponse = await axios.get(`${BASE_URL}/dashboard/charts`, { headers });
      console.log('✅ Status:', chartsResponse.status);
      console.log('✅ Charts data:', JSON.stringify(chartsResponse.data, null, 2));
    } catch (error) {
      console.log('❌ Charts endpoint error:', error.response?.data || error.message);
    }
    
    // Test endpoint dashboard recommendations
    console.log('\n💡 Testing /api/dashboard/recommendations');
    try {
      const recResponse = await axios.get(`${BASE_URL}/dashboard/recommendations`, { headers });
      console.log('✅ Status:', recResponse.status);
      console.log('✅ Recommendations data:', JSON.stringify(recResponse.data, null, 2));
    } catch (error) {
      console.log('❌ Recommendations endpoint error:', error.response?.data || error.message);
    }
    
  } catch (loginError) {
    console.log('❌ Login failed:', loginError.response?.data?.message || loginError.message);
    console.log('\nPlease create a test user or use an existing user to get a valid token');
  }
}

debugDashboard();