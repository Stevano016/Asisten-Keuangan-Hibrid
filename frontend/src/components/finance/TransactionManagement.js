import React, { useState, useEffect } from 'react';
import TransactionForm from './TransactionForm';
import TransactionTable from './TransactionTable';
import { transactionAPI } from '../../api/transactionAPI';

const TransactionManagement = () => {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [filters, setFilters] = useState({
    dateRange: { start: '', end: '' },
    category: '',
    account: '',
    search: ''
  });
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Fetch transactions from API
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await transactionAPI.getTransactions();
        setTransactions(response.data.data.transactions);
        setFilteredTransactions(response.data.data.transactions);
      } catch (error) {
        console.error('Error fetching transactions:', error);
        // Show error to user instead of mock data
        alert('Error loading transactions: ' + error.response?.data?.message || error.message);
        setTransactions([]);
        setFilteredTransactions([]);
      }
    };

    fetchTransactions();
  }, []);

  // Apply filters
  useEffect(() => {
    let result = [...transactions];
    
    // Apply date range filter
    if (filters.dateRange.start) {
      result = result.filter(t => new Date(t.date) >= new Date(filters.dateRange.start));
    }
    if (filters.dateRange.end) {
      result = result.filter(t => new Date(t.date) <= new Date(filters.dateRange.end));
    }
    
    // Apply category filter
    if (filters.category) {
      result = result.filter(t => t.category && t.category.toLowerCase().includes(filters.category.toLowerCase()));
    }
    
    // Apply account filter
    if (filters.account) {
      result = result.filter(t => t.account && t.account.toLowerCase().includes(filters.account.toLowerCase()));
    }
    
    // Apply search filter (search in notes, category, or amount)
    if (filters.search) {
      result = result.filter(t => 
        (t.notes && t.notes.toLowerCase().includes(filters.search.toLowerCase())) ||
        (t.category && t.category.toLowerCase().includes(filters.search.toLowerCase())) ||
        (t.amount && t.amount.toString().includes(filters.search))
      );
    }
    
    setFilteredTransactions(result);
  }, [filters, transactions]);

  // Handle form submission
  const handleFormSubmit = async (transactionData) => {
    try {
      if (editingTransaction) {
        // Update existing transaction
        await transactionAPI.updateTransaction(editingTransaction.id, transactionData);
        setTransactions(transactions.map(t => 
          t.id === editingTransaction.id ? { ...transactionData, id: editingTransaction.id } : t
        ));
        setEditingTransaction(null);
      } else {
        // Add new transaction
        const response = await transactionAPI.createTransaction(transactionData);
        setTransactions([...transactions, response.data.data]);
      }
    } catch (error) {
      console.error('Error saving transaction:', error);
      alert('Error saving transaction: ' + error.response?.data?.message || error.message);
    }
  };

  // Handle edit transaction
  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
  };

  // Handle delete transaction
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await transactionAPI.deleteTransaction(id);
        setTransactions(transactions.filter(t => t.id !== id));
      } catch (error) {
        console.error('Error deleting transaction:', error);
        alert('Error deleting transaction: ' + error.response?.data?.message || error.message);
      }
    }
  };

  // Handle filter changes
  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 dark:text-white">Manajemen Transaksi</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 dark:text-gray-200">
                {editingTransaction ? 'Edit Transaksi' : 'Tambah Transaksi Baru'}
              </h2>
              <TransactionForm 
                onSubmit={handleFormSubmit} 
                editingTransaction={editingTransaction}
                onCancel={() => setEditingTransaction(null)}
              />
            </div>
          </div>

          {/* Table Section */}
          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 dark:text-gray-200">Daftar Transaksi</h2>
              
              {/* Filters */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Tanggal Awal</label>
                  <input
                    type="date"
                    className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    value={filters.dateRange.start}
                    onChange={(e) => handleFilterChange('dateRange', {...filters.dateRange, start: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Tanggal Akhir</label>
                  <input
                    type="date"
                    className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    value={filters.dateRange.end}
                    onChange={(e) => handleFilterChange('dateRange', {...filters.dateRange, end: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Kategori</label>
                  <input
                    type="text"
                    placeholder="Cari kategori..."
                    className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    value={filters.category}
                    onChange={(e) => handleFilterChange('category', e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Akun</label>
                  <input
                    type="text"
                    placeholder="Cari akun..."
                    className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    value={filters.account}
                    onChange={(e) => handleFilterChange('account', e.target.value)}
                  />
                </div>
              </div>
              
              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Cari</label>
                <input
                  type="text"
                  placeholder="Cari di semua kolom..."
                  className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                />
              </div>
              
              {/* Transaction Table */}
              <div className="max-h-[500px] overflow-y-auto hide-scrollbar">
                <TransactionTable 
                  transactions={filteredTransactions} 
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionManagement;