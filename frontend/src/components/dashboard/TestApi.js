import React, { useState, useEffect } from 'react';
import { dashboardAPI, transactionAPI, accountAPI } from '../../api';

const TestApi = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('Fetching dashboard data...');
        const response = await dashboardAPI.getDashboardSummary();
        console.log('API Response:', response);
        setData({
          endpoint: 'dashboard/summary',
          data: response.data
        });
      } catch (err) {
        console.error('API Error:', err);
        setError(err.message);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    const fetchAllData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch all data sources
        const [dashboardRes, transactionsRes, accountsRes, summaryRes] = await Promise.all([
          dashboardAPI.getDashboardSummary().catch(err => ({ error: err })),
          transactionAPI.getTransactions({}).catch(err => ({ error: err })),
          accountAPI.getAccounts().catch(err => ({ error: err })),
          transactionAPI.getTransactionSummary().catch(err => ({ error: err }))
        ]);
        
        setData({
          dashboard: dashboardRes.error ? { error: dashboardRes.error.message } : dashboardRes.data,
          transactions: transactionsRes.error ? { error: transactionsRes.error.message } : transactionsRes.data,
          accounts: accountsRes.error ? { error: accountsRes.error.message } : accountsRes.data,
          summary: summaryRes.error ? { error: summaryRes.error.message } : summaryRes.data
        });
      } catch (err) {
        console.error('API Error:', err);
        setError(err.message);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  if (error) {
    return (
      <div className="p-6 bg-red-100 text-red-800">
        <h2>Error:</h2>
        <pre>{JSON.stringify(error, null, 2)}</pre>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2>API Test Results:</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default TestApi;