import React, { useState, useEffect } from 'react';
import ReportGenerator from './ReportGenerator';
import ExpenseTrendChart from './ExpenseTrendChart';
import CategoryBreakdownChart from './CategoryBreakdownChart';
import { transactionAPI } from '../../api'; // Import API service
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';

const ReportsAndAnalysis = () => {
  const [transactions, setTransactions] = useState([]);
  const [reportData, setReportData] = useState(null);
  const [timeRange, setTimeRange] = useState({
    start: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().substr(0, 10), // First day of current month
    end: new Date().toISOString().substr(0, 10) // Today
  });
  const [reportType, setReportType] = useState('monthly'); // monthly, quarterly, yearly
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch real data from API
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch all transactions from API
        const response = await transactionAPI.getTransactions();
        console.log('Fetched transactions:', response.data.data);
        
        // Extract transactions array from response
        const transactionsData = response.data.data.transactions || response.data.data || [];
        setTransactions(transactionsData);
      } catch (err) {
        console.error('Error fetching transactions:', err);
        setError('Gagal memuat data transaksi: ' + (err.response?.data?.message || err.message));
        // Fallback to mock data if API fails
        const mockTransactions = [
          { id: 1, date: '2023-06-15', amount: 6200000, type: 'income', category: 'Gaji', account: 'Bank BCA', notes: 'Gaji bulan Juni' },
          { id: 2, date: '2023-06-14', amount: -850000, type: 'expense', category: 'Makanan', account: 'Dompet', notes: 'Belanja bulan ini' },
          { id: 3, date: '2023-06-13', amount: -250000, type: 'expense', category: 'Transportasi', account: 'Dompet', notes: 'BBM' },
          { id: 4, date: '2023-06-12', amount: -450000, type: 'expense', category: 'Tagihan', account: 'E-Wallet', notes: 'Bayar listrik' },
          { id: 5, date: '2023-06-10', amount: -200000, type: 'expense', category: 'Transportasi', account: 'Dompet', notes: 'Ojek online' },
          { id: 6, date: '2023-06-09', amount: -150000, type: 'expense', category: 'Hiburan', account: 'Dompet', notes: 'Nonton bioskop' },
          { id: 7, date: '2023-06-08', amount: -300000, type: 'expense', category: 'Makanan', account: 'E-Wallet', notes: 'Restoran' },
          { id: 8, date: '2023-05-15', amount: 5800000, type: 'income', category: 'Gaji', account: 'Bank BCA', notes: 'Gaji bulan Mei' },
          { id: 9, date: '2023-05-14', amount: -750000, type: 'expense', category: 'Makanan', account: 'Dompet', notes: 'Belanja bulan Mei' },
          { id: 10, date: '2023-05-13', amount: -300000, type: 'expense', category: 'Transportasi', account: 'Dompet', notes: 'Transportasi' },
          { id: 11, date: '2023-04-15', amount: 5500000, type: 'income', category: 'Gaji', account: 'Bank BCA', notes: 'Gaji bulan April' },
          { id: 12, date: '2023-04-14', amount: -900000, type: 'expense', category: 'Makanan', account: 'Dompet', notes: 'Belanja bulan April' },
          { id: 13, date: '2023-03-15', amount: 5200000, type: 'income', category: 'Gaji', account: 'Bank BCA', notes: 'Gaji bulan Maret' },
          { id: 14, date: '2023-03-14', amount: -800000, type: 'expense', category: 'Makanan', account: 'Dompet', notes: 'Belanja bulan Maret' },
          { id: 15, date: '2023-02-15', amount: 5000000, type: 'income', category: 'Gaji', account: 'Bank BCA', notes: 'Gaji bulan Februari' },
          { id: 16, date: '2023-02-14', amount: -700000, type: 'expense', category: 'Makanan', account: 'Dompet', notes: 'Belanja bulan Februari' },
          { id: 17, date: '2023-01-15', amount: 4800000, type: 'income', category: 'Gaji', account: 'Bank BCA', notes: 'Gaji bulan Januari' },
          { id: 18, date: '2023-01-14', amount: -650000, type: 'expense', category: 'Makanan', account: 'Dompet', notes: 'Belanja bulan Januari' }
        ];
        setTransactions(mockTransactions);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  // Function to generate report data based on selected date range
  const generateReportData = () => {
    const startDate = new Date(timeRange.start);
    const endDate = new Date(timeRange.end);
    
    // Filter transactions within the date range
    const filteredTransactions = transactions.filter(t => {
      const transactionDate = new Date(t.date);
      return transactionDate >= startDate && transactionDate <= endDate;
    });

    // Calculate summary
    const totalIncome = filteredTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + (parseFloat(t.amount) || 0), 0);
    
    const totalExpenses = filteredTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Math.abs(parseFloat(t.amount) || 0), 0);
    
    const net = totalIncome - totalExpenses;
    
    // Group expenses by category
    const categoryExpenses = {};
    filteredTransactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        if (categoryExpenses[t.category]) {
          categoryExpenses[t.category] += Math.abs(parseFloat(t.amount) || 0);
        } else {
          categoryExpenses[t.category] = Math.abs(parseFloat(t.amount) || 0);
        }
      });
    
    // Prepare data for trend chart (monthly expenses over time)
    const monthlyExpenses = {};
    filteredTransactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        const month = t.date.substring(0, 7); // YYYY-MM
        if (monthlyExpenses[month]) {
          monthlyExpenses[month] += Math.abs(parseFloat(t.amount) || 0);
        } else {
          monthlyExpenses[month] = Math.abs(parseFloat(t.amount) || 0);
        }
      });
    
    // Convert to array format for chart
    const trendData = Object.keys(monthlyExpenses).map(month => ({
      month,
      expenses: monthlyExpenses[month]
    })).sort((a, b) => new Date(a.month) - new Date(b.month));

    // Prepare category breakdown data
    const categoryBreakdown = Object.keys(categoryExpenses).map(category => ({
      name: category,
      value: categoryExpenses[category]
    }));

    return {
      transactions: filteredTransactions,
      summary: {
        totalIncome,
        totalExpenses,
        net
      },
      trendData,
      categoryBreakdown
    };
  };

  // Generate report data when transactions or time range changes
  useEffect(() => {
    if (transactions.length > 0) {
      const data = generateReportData();
      setReportData(data);
    }
  }, [transactions, timeRange]);

  // Handle time range changes
  const handleTimeRangeChange = (start, end) => {
    setTimeRange({ start, end });
  };

  // Handle report type changes
  const handleReportTypeChange = (type) => {
    setReportType(type);
    // Set default date ranges based on report type
    const today = new Date();
    let start = new Date();
    
    if (type === 'monthly') {
      start = new Date(today.getFullYear(), today.getMonth(), 1);
    } else if (type === 'quarterly') {
      const quarter = Math.floor(today.getMonth() / 3);
      start = new Date(today.getFullYear(), quarter * 3, 1);
    } else if (type === 'yearly') {
      start = new Date(today.getFullYear(), 0, 1);
    }
    
    handleTimeRangeChange(
      start.toISOString().substr(0, 10),
      today.toISOString().substr(0, 10)
    );
  };

  // Function to generate PDF report
  const generatePDFReport = () => {
    const doc = new jsPDF();

    // Title
    doc.setFontSize(18);
    doc.text('Laporan Keuangan', 105, 15, null, null, 'center');

    // Date range
    doc.setFontSize(12);
    const dateRange = `Periode: ${formatDate(timeRange.start)} - ${formatDate(timeRange.end)}`;
    doc.text(dateRange, 105, 25, null, null, 'center');

    // Summary table
    let yPosition = 40;
    doc.setFontSize(14);
    doc.text('Ringkasan', 15, yPosition);
    yPosition += 10;

    doc.setFontSize(12);
    doc.text(`Total Pemasukan: ${formatCurrency(reportData.summary.totalIncome)}`, 15, yPosition);
    yPosition += 8;
    doc.text(`Total Pengeluaran: ${formatCurrency(reportData.summary.totalExpenses)}`, 15, yPosition);
    yPosition += 8;
    const netText = `Sisa: ${formatCurrency(reportData.summary.net)}`;
    doc.text(netText, 15, yPosition);
    yPosition += 15;

    // Category breakdown
    doc.setFontSize(14);
    doc.text('Pembagian Kategori', 15, yPosition);
    yPosition += 10;

    doc.setFontSize(12);
    reportData.categoryBreakdown.forEach(category => {
      const percentage = (category.value / reportData.summary.totalExpenses * 100).toFixed(2);
      const categoryText = `${category.name}: ${formatCurrency(category.value)} (${percentage}%)`;
      doc.text(categoryText, 15, yPosition);
      yPosition += 8;
    });

    yPosition += 10;

    // Transaction details
    doc.setFontSize(14);
    doc.text('Transaksi Terperinci', 15, yPosition);
    yPosition += 10;

    doc.setFontSize(10);
    reportData.transactions.forEach(transaction => {
      if (yPosition > 280) { // Add new page if needed
        doc.addPage();
        yPosition = 20;
      }
      const transactionText = `${formatDate(transaction.date)} - ${transaction.notes} (${transaction.category}): ${formatCurrency(transaction.amount)}`;
      doc.text(transactionText, 15, yPosition);
      yPosition += 6;
    });

    // Save the PDF
    doc.save(`Laporan_Keuangan_${timeRange.start}_to_${timeRange.end}.pdf`);
  };

  // Function to generate Excel report
  const generateExcelReport = () => {
    // Create a workbook
    const wb = XLSX.utils.book_new();

    // Summary sheet
    const summaryData = [
      ['Deskripsi', 'Jumlah'],
      ['Total Pemasukan', reportData.summary.totalIncome],
      ['Total Pengeluaran', reportData.summary.totalExpenses],
      ['Sisa', reportData.summary.net]
    ];
    const summaryWS = XLSX.utils.aoa_to_sheet(summaryData);
    XLSX.utils.book_append_sheet(wb, summaryWS, 'Ringkasan');

    // Category breakdown sheet
    const categoryData = [
      ['Kategori', 'Jumlah', 'Persentase']
    ];
    reportData.categoryBreakdown.forEach(category => {
      const percentage = (category.value / reportData.summary.totalExpenses * 100).toFixed(2);
      categoryData.push([category.name, category.value, `${percentage}%`]);
    });
    const categoryWS = XLSX.utils.aoa_to_sheet(categoryData);
    XLSX.utils.book_append_sheet(wb, categoryWS, 'Kategori');

    // Detailed transactions sheet
    const transactionData = [
      ['Tanggal', 'Deskripsi', 'Kategori', 'Jumlah']
    ];
    reportData.transactions.forEach(transaction => {
      transactionData.push([
        transaction.date,
        transaction.notes,
        transaction.category,
        transaction.amount
      ]);
    });
    const transactionWS = XLSX.utils.aoa_to_sheet(transactionData);
    XLSX.utils.book_append_sheet(wb, transactionWS, 'Transaksi');

    // Save the Excel file
    XLSX.writeFile(wb, `Laporan_Keuangan_${timeRange.start}_to_${timeRange.end}.xlsx`);
  };

  // Format currency function
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  // Format date function
  const formatDate = (dateString) => {
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  // Generate a report download
  const generateReport = (format) => {
    if (format === 'PDF') {
      generatePDFReport();
    } else if (format === 'Excel') {
      generateExcelReport();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 dark:text-white">Laporan & Analisis</h1>
        
        {/* Controls Section */}
        <div className="bg-white p-6 rounded-lg shadow mb-8 dark:bg-gray-800 dark:border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Report Type Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">Jenis Laporan</label>
              <div className="flex space-x-2">
                {[
                  { key: 'monthly', label: 'Bulanan' },
                  { key: 'quarterly', label: 'Triwulanan' },
                  { key: 'yearly', label: 'Tahunan' }
                ].map((type) => (
                  <button
                    key={type.key}
                    onClick={() => handleReportTypeChange(type.key)}
                    className={`px-4 py-2 rounded-md text-sm font-medium ${
                      reportType === type.key
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Date Range Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Tanggal Awal</label>
              <input
                type="date"
                value={timeRange.start}
                onChange={(e) => handleTimeRangeChange(e.target.value, timeRange.end)}
                className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Tanggal Akhir</label>
              <input
                type="date"
                value={timeRange.end}
                onChange={(e) => handleTimeRangeChange(timeRange.start, e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>
          </div>

          {/* Export Buttons */}
          <div className="mt-6 flex space-x-3">
            <button
              onClick={() => generateReport('PDF')}
              disabled={loading || !reportData}
              className={`px-4 py-2 rounded-md text-white ${loading || !reportData ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700'}`}
            >
              {loading ? 'Memproses...' : 'Unduh PDF'}
            </button>
            <button
              onClick={() => generateReport('Excel')}
              disabled={loading || !reportData}
              className={`px-4 py-2 rounded-md text-white ${loading || !reportData ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}
            >
              {loading ? 'Memproses...' : 'Unduh Excel'}
            </button>
          </div>
        </div>

        {/* Loading and Error States */}
        {loading && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Memuat data transaksi...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6 dark:bg-red-900/30 dark:border-red-700 dark:text-red-300">
            <p>{error}</p>
            <p className="mt-2 text-sm">Menampilkan data contoh sebagai fallback.</p>
          </div>
        )}

        {/* Summary Cards */}
        {!loading && reportData && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
              <h3 className="text-lg font-medium text-gray-700 mb-2 dark:text-gray-300">Total Pemasukan</h3>
              <p className="text-2xl font-semibold text-green-600 mt-2 dark:text-green-400">
                {formatCurrency(reportData.summary.totalIncome)}
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
              <h3 className="text-lg font-medium text-gray-700 mb-2 dark:text-gray-300">Total Pengeluaran</h3>
              <p className="text-2xl font-semibold text-red-600 mt-2 dark:text-red-400">
                {formatCurrency(reportData.summary.totalExpenses)}
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
              <h3 className="text-lg font-medium text-gray-700 mb-2 dark:text-gray-300">Sisa</h3>
              <p className={`text-2xl font-semibold ${reportData.summary.net >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'} mt-2`}>
                {formatCurrency(reportData.summary.net)}
              </p>
            </div>
          </div>
        )}

        {/* Summary Cards */}
        {reportData && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
              <h3 className="text-lg font-medium text-gray-700 mb-2 dark:text-gray-300">Total Pemasukan</h3>
              <p className="text-2xl font-semibold text-green-600 mt-2 dark:text-green-400">
                {formatCurrency(reportData.summary.totalIncome)}
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
              <h3 className="text-lg font-medium text-gray-700 mb-2 dark:text-gray-300">Total Pengeluaran</h3>
              <p className="text-2xl font-semibold text-red-600 mt-2 dark:text-red-400">
                {formatCurrency(reportData.summary.totalExpenses)}
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
              <h3 className="text-lg font-medium text-gray-700 mb-2 dark:text-gray-300">Sisa</h3>
              <p className={`text-2xl font-semibold ${reportData.summary.net >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'} mt-2`}>
                {formatCurrency(reportData.summary.net)}
              </p>
            </div>
          </div>
        )}

        {/* Charts Section */}
        {!loading && reportData && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Trend Chart */}
            <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 dark:text-gray-200">Tren Pengeluaran</h2>
              {reportData && reportData.trendData.length > 0 ? (
                <div className="h-[300px]">
                  <ExpenseTrendChart data={reportData.trendData} />
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  Tidak ada data pengeluaran untuk periode yang dipilih
                </div>
              )}
            </div>

            {/* Category Breakdown Chart */}
            <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 dark:text-gray-200">Pembagian Kategori</h2>
              {reportData && reportData.categoryBreakdown.length > 0 ? (
                <div className="h-[300px]">
                  <CategoryBreakdownChart data={reportData.categoryBreakdown} />
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  Tidak ada data kategori untuk periode yang dipilih
                </div>
              )}
            </div>
          </div>
        )}

        {/* Report Generator */}
        <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 dark:text-gray-200">Generator Laporan</h2>
          <div className="max-h-[500px] overflow-y-auto hide-scrollbar">
            {!loading && reportData ? (
              <ReportGenerator 
                reportData={reportData} 
                timeRange={timeRange} 
                reportType={reportType} 
              />
            ) : loading ? (
              <div className="text-center py-4 text-gray-500 dark:text-gray-400">Memproses data...</div>
            ) : (
              <div className="text-center py-4 text-gray-500 dark:text-gray-400">
                {error ? 'Gagal memuat data' : 'Silakan pilih periode untuk melihat laporan'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsAndAnalysis;