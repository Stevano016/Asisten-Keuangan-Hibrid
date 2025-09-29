// Test script untuk memeriksa endpoint budgets
const axios = require('axios');

async function testBudgetsAPI() {
  try {
    console.log('Testing budgets API endpoints...\n');
    
    // Coba akses endpoint budgets tanpa auth (harus error 401)
    console.log('1. Testing GET /api/budgets without auth...');
    try {
      const response = await axios.get('http://localhost:5000/api/budgets');
      console.log('   Status:', response.status);
      console.log('   Response:', response.data);
    } catch (error) {
      if (error.response) {
        console.log('   Status:', error.response.status);
        console.log('   Expected Unauthorized error:', error.response.data?.message || 'No message');
      } else {
        console.log('   Network error:', error.message);
      }
    }
    
    // Coba login dulu untuk mendapatkan token
    console.log('\n2. Testing login to get auth token...');
    try {
      const loginResponse = await axios.post('http://localhost:5000/api/users/login', {
        email: 'test.dashboard@example.com',
        password: 'password123'
      });
      
      const token = loginResponse.data.data.token;
      console.log('   Login successful');
      console.log('   Token (first 20 chars):', token.substring(0, 20) + '...');
      
      // Coba akses endpoint budgets dengan auth
      console.log('\n3. Testing GET /api/budgets with auth...');
      try {
        const budgetsResponse = await axios.get('http://localhost:5000/api/budgets', {
          headers: {
            'x-auth-token': token
          }
        });
        
        console.log('   Status:', budgetsResponse.status);
        console.log('   Data length:', budgetsResponse.data.data?.length || 0);
        console.log('   Sample data:', JSON.stringify(budgetsResponse.data.data?.slice(0, 2), null, 2));
      } catch (budgetError) {
        if (budgetError.response) {
          console.log('   Status:', budgetError.response.status);
          console.log('   Error:', budgetError.response.data?.message || 'No message');
        } else {
          console.log('   Network error:', budgetError.message);
        }
      }
      
      // Coba buat budget baru
      console.log('\n4. Testing POST /api/budgets with auth...');
      try {
        const newBudget = {
          category: 'Makanan',
          amount: 1500000,
          month: '2023-06',
          notes: 'Test budget'
        };
        
        const createResponse = await axios.post('http://localhost:5000/api/budgets', newBudget, {
          headers: {
            'x-auth-token': token
          }
        });
        
        console.log('   Status:', createResponse.status);
        console.log('   Created budget ID:', createResponse.data.data?.id);
        console.log('   Response:', JSON.stringify(createResponse.data, null, 2));
      } catch (createError) {
        if (createError.response) {
          console.log('   Status:', createError.response.status);
          console.log('   Error:', createError.response.data?.message || 'No message');
          console.log('   Full error:', JSON.stringify(createError.response.data, null, 2));
        } else {
          console.log('   Network error:', createError.message);
        }
      }
      
    } catch (loginError) {
      console.log('   Login failed:', loginError.response?.data?.message || loginError.message);
    }
    
  } catch (error) {
    console.error('Unexpected error:', error.message);
  }
}

testBudgetsAPI();