// File debug untuk memastikan data dari API sampai ke komponen
import React, { useState, useEffect } from 'react';
import { dashboardAPI } from '../api';

const DashboardDebug = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        console.log('Mengambil data dari API dashboard...');
        
        // Ambil semua data dashboard
        const [summaryRes, chartsRes, recRes] = await Promise.all([
          dashboardAPI.getDashboardSummary(),
          dashboardAPI.getDashboardCharts(),
          dashboardAPI.getFinancialRecommendations()
        ]);
        
        console.log('Data summary diterima:', summaryRes.data.data);
        console.log('Data charts diterima:', chartsRes.data.data);
        console.log('Data rekomendasi diterima:', recRes.data.data);
        
        setDashboardData({
          summary: summaryRes.data.data,
          charts: chartsRes.data.data,
          recommendations: recRes.data.data
        });
        
        console.log('Data berhasil ditetapkan ke state');
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="p-4">Memuat data dari backend...</div>;
  if (error) return <div className="p-4 text-red-500">Error: {error}</div>;

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Debug Dashboard Data</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-100 p-4 rounded">
          <h3 className="font-semibold mb-2">Ringkasan Utama</h3>
          <pre className="text-sm overflow-auto max-h-40">
            {JSON.stringify(dashboardData.summary.summary, null, 2)}
          </pre>
        </div>
        
        <div className="bg-gray-100 p-4 rounded">
          <h3 className="font-semibold mb-2">Transaksi Terbaru (5)</h3>
          <pre className="text-sm overflow-auto max-h-40">
            {JSON.stringify(dashboardData.summary.recentTransactions, null, 2)}
          </pre>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-100 p-4 rounded">
          <h3 className="font-semibold mb-2">Akun ({dashboardData.summary.accounts.length})</h3>
          <pre className="text-sm overflow-auto max-h-40">
            {JSON.stringify(dashboardData.summary.accounts, null, 2)}
          </pre>
        </div>
        
        <div className="bg-gray-100 p-4 rounded">
          <h3 className="font-semibold mb-2">Tujuan Keuangan ({dashboardData.summary.financialGoals.length})</h3>
          <pre className="text-sm overflow-auto max-h-40">
            {JSON.stringify(dashboardData.summary.financialGoals, null, 2)}
          </pre>
        </div>
        
        <div className="bg-gray-100 p-4 rounded">
          <h3 className="font-semibold mb-2">Rekomendasi ({dashboardData.recommendations.recommendations.length})</h3>
          <pre className="text-sm overflow-auto max-h-40">
            {JSON.stringify(dashboardData.recommendations.recommendations, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default DashboardDebug;