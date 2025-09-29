import React, { useState, useEffect } from 'react';
import FinancialGoalsForm from './FinancialGoalsForm';
import FinancialGoalsProgress from './FinancialGoalsProgress';
import SavingsModal from './SavingsModal'; // Component to handle adding savings to goals
import { financialGoalAPI } from '../../api/financialGoalAPI';

const FinancialGoals = () => {
  const [goals, setGoals] = useState([]);
  const [accounts, setAccounts] = useState([
    { name: 'Dompet', balance: 2500000 },
    { name: 'Bank BCA', balance: 12000000 },
    { name: 'E-Wallet', balance: 1250000 }
  ]);
  const [editingGoal, setEditingGoal] = useState(null);
  const [savingsModalOpen, setSavingsModalOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch financial goals from API
  useEffect(() => {
    const fetchFinancialGoals = async () => {
      try {
        setLoading(true);
        const response = await financialGoalAPI.getFinancialGoals();
        setGoals(response.data.data);
      } catch (error) {
        console.error('Error fetching financial goals:', error);
        // Show error to user instead of mock data
        alert('Error loading financial goals: ' + error.response?.data?.message || error.message);
        setGoals([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFinancialGoals();
  }, []);

  // Handle form submission for goals
  const handleGoalFormSubmit = async (goalData) => {
    try {
      if (editingGoal) {
        // Update existing goal
        const response = await financialGoalAPI.updateFinancialGoal(editingGoal.id, {
          ...goalData,
          current: editingGoal.current // Preserve current amount when updating
        });
        setGoals(goals.map(g => 
          g.id === editingGoal.id ? response.data.data : g
        ));
        setEditingGoal(null);
      } else {
        // Add new goal
        const response = await financialGoalAPI.createFinancialGoal(goalData);
        setGoals([...goals, response.data.data]);
      }
    } catch (error) {
      console.error('Error saving financial goal:', error);
      alert('Error saving financial goal: ' + error.response?.data?.message || error.message);
    }
  };

  // Handle edit goal
  const handleEdit = (goal) => {
    setEditingGoal(goal);
  };

  // Handle delete goal
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this financial goal?')) {
      try {
        await financialGoalAPI.deleteFinancialGoal(id);
        setGoals(goals.filter(g => g.id !== id));
      } catch (error) {
        console.error('Error deleting financial goal:', error);
        alert('Error deleting financial goal: ' + error.response?.data?.message || error.message);
      }
    }
  };

  // Handle savings contribution
  const handleAddSavings = (goalId, amount, sourceAccount) => {
    // Update goal with new savings
    setGoals(goals.map(goal => {
      if (goal.id === goalId) {
        const newCurrent = goal.current + amount;
        return { ...goal, current: newCurrent };
      }
      return goal;
    }));

    // Update account balance
    setAccounts(accounts.map(account => {
      if (account.name === sourceAccount) {
        return { ...account, balance: account.balance - amount };
      }
      return account;
    }));

    // Close modal
    setSavingsModalOpen(false);
    setSelectedGoal(null);
  };

  // Open savings modal
  const openSavingsModal = (goal) => {
    setSelectedGoal(goal);
    setSavingsModalOpen(true);
  };

  // Close savings modal
  const closeSavingsModal = () => {
    setSavingsModalOpen(false);
    setSelectedGoal(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 dark:text-white">Tujuan Keuangan</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 dark:text-gray-200">
                {editingGoal ? 'Edit Tujuan' : 'Tambah Tujuan Baru'}
              </h2>
              <FinancialGoalsForm 
                onSubmit={handleGoalFormSubmit} 
                editingGoal={editingGoal}
                onCancel={() => setEditingGoal(null)}
                goals={goals}
              />
            </div>
          </div>

          {/* Goals Progress Section */}
          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 dark:text-gray-200">Kemajuan Tujuan</h2>
              
              {/* Month selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">Pilih Bulan</label>
                <select className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                  <option value="2023-06" className="dark:bg-gray-700 dark:text-white">Juni 2023</option>
                  <option value="2023-05" className="dark:bg-gray-700 dark:text-white">Mei 2023</option>
                  <option value="2023-04" className="dark:bg-gray-700 dark:text-white">April 2023</option>
                  <option value="2023-03" className="dark:bg-gray-700 dark:text-white">Maret 2023</option>
                  <option value="2023-02" className="dark:bg-gray-700 dark:text-white">Februari 2023</option>
                  <option value="2023-01" className="dark:bg-gray-700 dark:text-white">Januari 2023</option>
                </select>
              </div>
              
              {/* Goals Progress List */}
              <div className="max-h-[500px] overflow-y-auto hide-scrollbar">
                <FinancialGoalsProgress 
                  goals={goals} 
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onAddSavings={openSavingsModal}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Savings Modal */}
        {savingsModalOpen && selectedGoal && (
          <SavingsModal 
            goal={selectedGoal}
            accounts={accounts}
            onSave={handleAddSavings}
            onClose={closeSavingsModal}
          />
        )}
      </div>
    </div>
  );
};

export default FinancialGoals;