const axios = require('axios');

// Simple test script for the Quick Check features
async function testQuickCheckFeatures() {
  // This assumes your server is running on localhost:5000
  const baseURL = process.env.API_BASE_URL || 'http://localhost:5000/api';
  
  // This is a mock token - in a real scenario, you would need a valid JWT token
  const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImlhdCI6MTUxNjIzOTAyMn0.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

  const headers = {
    'Authorization': `Bearer ${mockToken}`,
    'Content-Type': 'application/json'
  };

  console.log('Testing Quick Check Features...\n');

  try {
    // Test 1: Current Balance
    console.log('1. Testing Current Balance...');
    const balanceResponse = await axios.get(`${baseURL}/dashboard/balance`, { headers });
    console.log('Balance:', balanceResponse.data);
    console.log('');

    // Test 2: Today's Expenses
    console.log('2. Testing Today\'s Expenses...');
    const expensesResponse = await axios.get(`${baseURL}/dashboard/today-expenses`, { headers });
    console.log('Today\'s Expenses:', expensesResponse.data);
    console.log('');

    // Test 3: Remaining Budget for Food
    console.log('3. Testing Remaining Budget for Food...');
    const budgetResponse = await axios.get(`${baseURL}/dashboard/remaining-budget?category=Makanan`, { headers });
    console.log('Remaining Food Budget:', budgetResponse.data);
    console.log('');

    console.log('All Quick Check tests completed successfully!');
  } catch (error) {
    console.error('Error during testing:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
    }
  }
}

// Run the test
testQuickCheckFeatures();

module.exports = { testQuickCheckFeatures };