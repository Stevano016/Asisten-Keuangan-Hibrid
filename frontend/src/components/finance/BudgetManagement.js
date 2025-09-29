import React, { useState, useEffect } from 'react';
import BudgetForm from './BudgetForm';
import BudgetProgress from './BudgetProgress';
import MonthPicker from './MonthPicker';
import { budgetAPI, transactionAPI } from '../../api';

const BudgetManagement = () => {
  const [budgets, setBudgets] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [editingBudget, setEditingBudget] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().substr(0, 7)); // Format YYYY-MM
  const [loading, setLoading] = useState(true);

  // Fetch budgets and transactions from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        console.log('Fetching data for month:', selectedMonth);
        
        // Fetch budgets for selected month
        const budgetsResponse = await budgetAPI.getBudgets({ month: selectedMonth });
        console.log('Budgets response:', budgetsResponse);
        setBudgets(budgetsResponse.data.data || []);
        
        // Fetch all transactions for calculating used amounts
        const transactionsResponse = await transactionAPI.getTransactions();
        console.log('Transactions response:', transactionsResponse);
        setTransactions(transactionsResponse.data.data?.transactions || []);
      } catch (error) {
        console.error('Error fetching data:', error);
        console.error('Error response:', error.response);
        alert('Error loading budget data: ' + (error.response?.data?.message || error.message));
        // Set empty arrays on error to prevent UI crashes
        setBudgets([]);
        setTransactions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedMonth]);

  // Handle form submission
  const handleFormSubmit = async (budgetData) => {
    try {
      console.log('Submitting budget data:', budgetData);
      if (editingBudget) {
        // Update existing budget
        const updateResponse = await budgetAPI.updateBudget(editingBudget.id, budgetData);
        console.log('Update response:', updateResponse);
        // Refresh the budgets list
        const response = await budgetAPI.getBudgets({ month: selectedMonth });
        setBudgets(response.data.data);
        setEditingBudget(null);
      } else {
        // Add new budget
        console.log('Creating new budget with data:', budgetData);
        const response = await budgetAPI.createBudget(budgetData);
        console.log('Create response:', response);
        // After creating, refresh the budgets list to ensure consistency
        const refreshedResponse = await budgetAPI.getBudgets({ month: selectedMonth });
        setBudgets(refreshedResponse.data.data);
      }
    } catch (error) {
      console.error('Error saving budget:', error);
      console.error('Error response:', error.response);
      alert('Error saving budget: ' + (error.response?.data?.message || error.message));
    }
  };

  // Handle edit budget
  const handleEdit = (budget) => {
    setEditingBudget(budget);
  };

  // Handle delete budget
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this budget?')) {
      try {
        await budgetAPI.deleteBudget(id);
        // Refresh the budgets list
        const response = await budgetAPI.getBudgets({ month: selectedMonth });
        setBudgets(response.data.data);
      } catch (error) {
        console.error('Error deleting budget:', error);
        alert('Error deleting budget: ' + error.response?.data?.message || error.message);
      }
    }
  };

  // Calculate used amount based on transactions
  const calculateUsedAmount = (category, month) => {
    const yearMonth = month;
    const result = transactions
      .filter(t => 
        t.category === category && 
        t.type === 'expense' && 
        t.date && t.date.startsWith(yearMonth)
      )
      .reduce((sum, t) => sum + Math.abs(parseFloat(t.amount) || 0), 0);
    
    console.log(`Calculated used amount for ${category} in ${month}:`, result);
    return result;
  };

  // Filter budgets based on selected month and calculate used amounts
  const filteredBudgets = budgets
    .filter(budget => budget.month === selectedMonth)
    .map(budget => {
      const used = calculateUsedAmount(budget.category, budget.month);
      // Use the backend's used value if available, otherwise calculate it
      return { 
        ...budget, 
        used: budget.used !== undefined ? budget.used : used  // Use backend value if present, otherwise calculated value
      };
    });

  return (
    <div className="min-h-screen bg-gray-50 p-6 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 dark:text-white">Manajemen Anggaran</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 dark:text-gray-200">
                {editingBudget ? 'Edit Anggaran' : 'Tambah Anggaran Baru'}
              </h2>
              <BudgetForm 
                onSubmit={handleFormSubmit} 
                editingBudget={editingBudget}
                onCancel={() => setEditingBudget(null)}
                budgets={budgets}
              />
            </div>
          </div>

          {/* Budget Progress Section */}
          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 dark:text-gray-200">Kemajuan Anggaran</h2>
              
              {/* Month selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">Pilih Bulan</label>
                <MonthPicker 
                  selectedMonth={selectedMonth}
                  onMonthChange={setSelectedMonth}
                />
              </div>
              
              {/* Loading indicator */}
              {loading ? (
                <div className="flex justify-center items-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                </div>
              ) : (
                /* Budget Progress List */
                <div className="max-h-[500px] overflow-y-auto hide-scrollbar">
                  <BudgetProgress 
                    budgets={filteredBudgets} 
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetManagement;