import React, { useState, useEffect } from 'react';

const BudgetForm = ({ onSubmit, editingBudget, onCancel, budgets = [] }) => {
  const [formData, setFormData] = useState({
    category: '',
    amount: '',
    month: new Date().toISOString().substr(0, 7) // Set current month as default
  });

  const [errors, setErrors] = useState({});

  // Populate form when editing
  useEffect(() => {
    console.log('BudgetForm useEffect - editingBudget:', editingBudget);
    console.log('BudgetForm useEffect - budgets:', budgets);
    
    if (editingBudget) {
      setFormData({
        category: editingBudget.category || '',
        amount: editingBudget.amount || '',
        month: editingBudget.month || ''
      });
    } else {
      // Reset form for new budget
      setFormData({
        category: '',
        amount: '',
        month: new Date().toISOString().substr(0, 7) // Current year-month
      });
      setErrors({});
    }
  }, [editingBudget, budgets]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    console.log('Validating form with data:', formData);
    console.log('Budgets available for validation:', budgets);
    console.log('Editing budget:', editingBudget);

    if (!formData.category.trim()) {
      newErrors.category = 'Kategori wajib diisi';
    } else {
      // Check if a budget for this category and month already exists (and it's not the one being edited)
      // Only check if we actually have budgets data and we're creating a new budget (not editing)
      if (!editingBudget && budgets && Array.isArray(budgets) && budgets.length > 0) {
        const existingBudget = budgets.find(b => 
          b.category === formData.category && 
          b.month === formData.month
        );
        console.log('Checking for duplicate budget:', { 
          category: formData.category, 
          month: formData.month,
          existing: !!existingBudget,
          budgetsLength: budgets.length
        });
        if (existingBudget) {
          newErrors.category = 'Anggaran untuk kategori ini sudah ada untuk bulan ini';
        }
      }
    }

    if (!formData.amount) {
      newErrors.amount = 'Jumlah wajib diisi';
    } else if (isNaN(formData.amount) || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Jumlah harus angka positif';
    }

    if (!formData.month) {
      newErrors.month = 'Bulan wajib dipilih';
    }

    console.log('Validation errors:', newErrors);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submit triggered');

    if (!validateForm()) {
      console.log('Form validation failed');
      return;
    }

    // Prepare budget data with proper formatting
    const budgetData = {
      category: formData.category.trim(),
      amount: parseFloat(formData.amount),
      month: formData.month,
      notes: '' // Add empty notes field
    };

    // Validate that amount is a positive number
    if (isNaN(budgetData.amount) || budgetData.amount <= 0) {
      console.error('Invalid amount:', budgetData.amount);
      setErrors({ amount: 'Jumlah harus angka positif' });
      return;
    }

    console.log('Form submitting budget data:', budgetData);
    onSubmit(budgetData);
  };

  const handleCancelEdit = () => {
    setErrors({});
    if (onCancel) {
      onCancel();
    }
  };

  // Common category options
  const categoryOptions = [
    'Makanan', 'Transportasi', 'Tagihan', 'Belanja', 
    'Kesehatan', 'Pendidikan', 'Hiburan', 'Lainnya'
  ];

  // Generate months for the last 12 months
  const generateMonthOptions = () => {
    const options = [];
    const today = new Date();
    for (let i = 0; i < 12; i++) {
      const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const value = date.toISOString().substr(0, 7);
      const display = date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
      options.push({ value, display });
    }
    return options.reverse();
  };

  const monthOptions = generateMonthOptions();

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Category */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Kategori *</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className={`w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white ${errors.category ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
        >
          <option value="" className="dark:bg-gray-700 dark:text-white">Pilih kategori</option>
          {categoryOptions.map((category, index) => (
            <option key={index} value={category} className="dark:bg-gray-700 dark:text-white">{category}</option>
          ))}
        </select>
        {errors.category && <p className="text-red-500 text-xs mt-1 dark:text-red-400">{errors.category}</p>}
      </div>

      {/* Amount */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Jumlah Anggaran (Rp) *</label>
        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          min="0"
          step="1000"
          className={`w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white ${errors.amount ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
          placeholder="0"
        />
        {errors.amount && <p className="text-red-500 text-xs mt-1 dark:text-red-400">{errors.amount}</p>}
      </div>

      {/* Month */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Bulan *</label>
        <select
          name="month"
          value={formData.month}
          onChange={handleChange}
          className={`w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white ${errors.month ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
        >
          <option value="" className="dark:bg-gray-700 dark:text-white">Pilih bulan</option>
          {monthOptions.map((option, index) => (
            <option key={index} value={option.value} className="dark:bg-gray-700 dark:text-white">{option.display}</option>
          ))}
        </select>
        {errors.month && <p className="text-red-500 text-xs mt-1 dark:text-red-400">{errors.month}</p>}
      </div>

      {/* Buttons */}
      <div className="flex space-x-3 pt-2">
        <button
          type="submit"
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors dark:hover:bg-blue-700"
        >
          {editingBudget ? 'Update Anggaran' : 'Tambah Anggaran'}
        </button>
        {editingBudget && (
          <button
            type="button"
            onClick={handleCancelEdit}
            className="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition-colors dark:hover:bg-gray-600"
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
};

export default BudgetForm;