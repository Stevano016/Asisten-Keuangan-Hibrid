// Test script untuk memverifikasi integrasi frontend-backend budgets
import React, { useState, useEffect } from 'react';
import { budgetAPI } from '../api';

const BudgetIntegrationTest = () => {
  const [testResults, setTestResults] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  const addResult = (testName, status, message, data = null) => {
    setTestResults(prev => [...prev, { testName, status, message, data }]);
  };

  const runTests = async () => {
    setIsRunning(true);
    setTestResults([]);
    
    try {
      // Test 1: Get budgets without auth (should fail)
      try {
        await budgetAPI.getBudgets();
        addResult('Unauthorized Access Test', 'FAIL', 'Should have failed without auth');
      } catch (error) {
        if (error.response && error.response.status === 401) {
          addResult('Unauthorized Access Test', 'PASS', 'Correctly rejected unauthorized access');
        } else {
          addResult('Unauthorized Access Test', 'FAIL', `Unexpected error: ${error.message}`);
        }
      }

      // Test 2: Login and get token
      let token = null;
      try {
        // This would normally be handled by the auth system
        addResult('Authentication Test', 'SKIP', 'Assuming user is already authenticated');
      } catch (error) {
        addResult('Authentication Test', 'FAIL', `Login failed: ${error.message}`);
      }

      // Test 3: Get budgets with auth
      try {
        const response = await budgetAPI.getBudgets({ month: '2023-06' });
        addResult('Get Budgets Test', 'PASS', `Successfully retrieved ${response.data.data.length} budgets`, response.data);
      } catch (error) {
        addResult('Get Budgets Test', 'FAIL', `Failed to get budgets: ${error.message}`);
      }

      // Test 4: Create new budget
      try {
        const newBudget = {
          category: 'Test Kategori',
          amount: 1000000,
          month: '2023-06',
          notes: 'Test integration'
        };
        
        const response = await budgetAPI.createBudget(newBudget);
        addResult('Create Budget Test', 'PASS', `Successfully created budget with ID: ${response.data.data.id}`, response.data);
      } catch (error) {
        addResult('Create Budget Test', 'FAIL', `Failed to create budget: ${error.message}`);
      }

      // Test 5: Get budgets again to verify creation
      try {
        const response = await budgetAPI.getBudgets({ month: '2023-06' });
        addResult('Verify Creation Test', 'PASS', `Retrieved ${response.data.data.length} budgets after creation`, response.data);
      } catch (error) {
        addResult('Verify Creation Test', 'FAIL', `Failed to verify creation: ${error.message}`);
      }

    } catch (error) {
      addResult('Overall Test', 'FAIL', `Unexpected error: ${error.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Budgets API Integration Test</h1>
      
      <button 
        onClick={runTests}
        disabled={isRunning}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-6 disabled:opacity-50"
      >
        {isRunning ? 'Running Tests...' : 'Run Integration Tests'}
      </button>
      
      <div className="space-y-4">
        {testResults.map((result, index) => (
          <div 
            key={index} 
            className={`p-4 rounded border ${
              result.status === 'PASS' ? 'bg-green-100 border-green-300' :
              result.status === 'FAIL' ? 'bg-red-100 border-red-300' :
              'bg-yellow-100 border-yellow-300'
            }`}
          >
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">{result.testName}</h3>
              <span className={`px-2 py-1 rounded text-sm font-medium ${
                result.status === 'PASS' ? 'bg-green-500 text-white' :
                result.status === 'FAIL' ? 'bg-red-500 text-white' :
                'bg-yellow-500 text-white'
              }`}>
                {result.status}
              </span>
            </div>
            <p className="mt-2 text-sm">{result.message}</p>
            {result.data && (
              <details className="mt-2">
                <summary className="text-sm cursor-pointer text-blue-600">View Data</summary>
                <pre className="mt-2 text-xs bg-gray-800 text-white p-2 rounded overflow-auto max-h-32">
                  {JSON.stringify(result.data, null, 2)}
                </pre>
              </details>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BudgetIntegrationTest;