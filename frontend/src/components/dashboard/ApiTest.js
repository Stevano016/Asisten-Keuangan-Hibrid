import React, { useState, useEffect } from 'react';
import { accountAPI, transactionAPI } from '../../api';

const ApiTest = () => {
  const [testResults, setTestResults] = useState({
    accounts: null,
    transactions: null,
    allTransactions: null
  });
  const [loading, setLoading] = useState(false);

  const runTests = async () => {
    setLoading(true);
    try {
      console.log('Running API tests...');
      
      // Test accounts endpoint
      console.log('Testing accounts endpoint...');
      const accountsResponse = await accountAPI.getAccounts();
      console.log('Accounts response:', accountsResponse);
      setTestResults(prev => ({ ...prev, accounts: accountsResponse }));

      // Test transactions endpoint (recent)
      console.log('Testing recent transactions endpoint...');
      const transactionsResponse = await transactionAPI.getTransactions({ limit: 10 });
      console.log('Recent transactions response:', transactionsResponse);
      setTestResults(prev => ({ ...prev, transactions: transactionsResponse }));

      // Test transactions endpoint (all)
      console.log('Testing all transactions endpoint...');
      const allTransactionsResponse = await transactionAPI.getTransactions({});
      console.log('All transactions response:', allTransactionsResponse);
      setTestResults(prev => ({ ...prev, allTransactions: allTransactionsResponse }));

    } catch (error) {
      console.error('API Test Error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runTests();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">API Test Results</h2>
      <button 
        onClick={runTests}
        disabled={loading}
        className="mb-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
      >
        {loading ? 'Testing...' : 'Run Tests'}
      </button>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border p-4 rounded">
          <h3 className="font-bold mb-2">Accounts</h3>
          <pre className="text-xs overflow-auto max-h-64">
            {JSON.stringify(testResults.accounts, null, 2)}
          </pre>
        </div>
        
        <div className="border p-4 rounded">
          <h3 className="font-bold mb-2">Recent Transactions</h3>
          <pre className="text-xs overflow-auto max-h-64">
            {JSON.stringify(testResults.transactions, null, 2)}
          </pre>
        </div>
        
        <div className="border p-4 rounded">
          <h3 className="font-bold mb-2">All Transactions</h3>
          <pre className="text-xs overflow-auto max-h-64">
            {JSON.stringify(testResults.allTransactions, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default ApiTest;