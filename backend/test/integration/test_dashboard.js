// Script untuk menguji endpoint dashboard
const axios = require('axios');

// Fungsi untuk login dan mendapatkan token
const loginAndGetToken = async (BASE_URL) => {
  try {
    const loginResponse = await axios.post(`${BASE_URL}/users/login`, {
      email: 'test.dashboard@example.com', // Gunakan email akun test
      password: 'password123'
    });
    
    return loginResponse.data.data.token;
  } catch (error) {
    console.log('❌ Login failed:', error.response?.data?.message || error.message);
    return null;
  }
};

const testDashboard = async () => {
  console.log('🧪 Testing dashboard endpoints...');
  
  const BASE_URL = 'http://localhost:5000/api';
  
  // Coba login terlebih dahulu untuk mendapatkan token
  console.log('\n🔐 Attempting to login to get authentication token...');
  const token = await loginAndGetToken(BASE_URL);
  
  if (!token) {
    console.log('❌ Cannot proceed without valid authentication token');
    console.log('💡 Make sure to create a test user with email: test.dashboard@example.com and password: password123');
    return;
  }
  
  console.log('✅ Successfully obtained authentication token');
  
  const headers = {
    'x-auth-token': token, // menggunakan header yang digunakan di frontend
    'Content-Type': 'application/json'
  };

  try {
    console.log('\n📋 Testing /api/dashboard/summary');
    const summaryResponse = await axios.get(`${BASE_URL}/dashboard/summary`, { headers });
    console.log('✅ Status:', summaryResponse.status);
    console.log('✅ Data structure OK:', !!summaryResponse.data?.data);
    console.log('✅ Summary keys:', Object.keys(summaryResponse.data?.data?.summary || {}));

    console.log('\n📊 Testing /api/dashboard/charts');
    const chartsResponse = await axios.get(`${BASE_URL}/dashboard/charts`, { headers });
    console.log('✅ Status:', chartsResponse.status);
    console.log('✅ Data structure OK:', !!chartsResponse.data?.data);
    console.log('✅ Monthly data length:', chartsResponse.data?.data?.monthlyData?.length || 0);
    console.log('✅ Category breakdown length:', chartsResponse.data?.data?.categoryBreakdown?.length || 0);

    console.log('\n💡 Testing /api/dashboard/recommendations');
    const recResponse = await axios.get(`${BASE_URL}/dashboard/recommendations`, { headers });
    console.log('✅ Status:', recResponse.status);
    console.log('✅ Data structure OK:', !!recResponse.data?.data);
    console.log('✅ Recommendations count:', recResponse.data?.data?.recommendations?.length || 0);

    console.log('\n🎉 All dashboard endpoints are responding correctly!');
    
    // Tampilkan contoh data untuk debugging
    console.log('\n📋 Sample Summary Data:');
    console.log(summaryResponse.data?.data?.summary);
    
    console.log('\n📊 Sample Monthly Data (first 2 items):');
    console.log(chartsResponse.data?.data?.monthlyData?.slice(0, 2));
    
    console.log('\n💡 Sample Recommendation (first 1 item):');
    console.log(recResponse.data?.data?.recommendations?.slice(0, 1));

  } catch (error) {
    if (error.response?.status === 401) {
      console.log('\n❌ Unauthorized - token may be invalid');
    } else if (error.response?.status === 404) {
      console.log('\n❌ Endpoint not found - check if the server is running and routes are defined correctly');
    } else {
      console.log('\n❌ Error:', error.message);
      console.log('💡 Check if the backend server is running on http://localhost:5000');
      if (error.response) {
        console.log('Status:', error.response.status);
        console.log('Response:', error.response.data);
      }
    }
  }
};

testDashboard();