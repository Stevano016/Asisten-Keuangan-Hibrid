import React, { useState, useEffect } from 'react';

const FinancialGoalsForm = ({ onSubmit, editingGoal, onCancel, goals }) => {
  const [formData, setFormData] = useState({
    name: '',
    target: '',
    deadline: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});

  // Populate form when editing
  useEffect(() => {
    if (editingGoal) {
      setFormData({
        name: editingGoal.name || '',
        target: editingGoal.target || '',
        deadline: editingGoal.deadline || '',
        notes: editingGoal.notes || ''
      });
    } else {
      // Reset form for new goal
      setFormData({
        name: '',
        target: '',
        deadline: '',
        notes: ''
      });
      setErrors({});
    }
  }, [editingGoal]);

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

    if (!formData.name.trim()) {
      newErrors.name = 'Nama tujuan wajib diisi';
    } else {
      // Check if a goal with this name already exists (and it's not the one being edited)
      const existingGoal = goals.find(g => 
        g.name.toLowerCase() === formData.name.toLowerCase() && 
        (!editingGoal || g.id !== editingGoal.id)
      );
      if (existingGoal) {
        newErrors.name = 'Tujuan dengan nama ini sudah ada';
      }
    }

    if (!formData.target) {
      newErrors.target = 'Target jumlah wajib diisi';
    } else if (isNaN(formData.target) || formData.target <= 0) {
      newErrors.target = 'Target jumlah harus angka positif';
    }

    if (!formData.deadline) {
      newErrors.deadline = 'Tenggat waktu wajib dipilih';
    } else {
      const deadlineDate = new Date(formData.deadline);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (deadlineDate < today) {
        newErrors.deadline = 'Tenggat waktu harus di masa depan';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Prepare goal data
    const goalData = {
      name: formData.name,
      targetAmount: parseFloat(formData.target), // Sesuaikan dengan nama field di database
      deadline: formData.deadline,
      notes: formData.notes,
      description: formData.notes,  // Gunakan notes sebagai description jika tidak ada field khusus
      startDate: new Date().toISOString().split('T')[0], // Tambahkan start date jika tidak otomatis
      category: 'Umum' // Default jika tidak disediakan
    };

    onSubmit(goalData);
  };

  const handleCancel = () => {
    setErrors({});
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Nama Tujuan *</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white ${errors.name ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
          placeholder="Contoh: Dana Darurat, Liburan ke Bali"
        />
        {errors.name && <p className="text-red-500 text-xs mt-1 dark:text-red-400">{errors.name}</p>}
      </div>

      {/* Target Amount */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Target Jumlah (Rp) *</label>
        <input
          type="number"
          name="target"
          value={formData.target}
          onChange={handleChange}
          className={`w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white ${errors.target ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
          placeholder="0"
        />
        {errors.target && <p className="text-red-500 text-xs mt-1 dark:text-red-400">{errors.target}</p>}
      </div>

      {/* Deadline */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Tenggat Waktu *</label>
        <input
          type="date"
          name="deadline"
          value={formData.deadline}
          onChange={handleChange}
          className={`w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white ${errors.deadline ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
        />
        {errors.deadline && <p className="text-red-500 text-xs mt-1 dark:text-red-400">{errors.deadline}</p>}
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Catatan</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          rows="3"
          placeholder="Tambahkan catatan (opsional)"
        ></textarea>
      </div>

      {/* Buttons */}
      <div className="flex space-x-3 pt-2">
        <button
          type="submit"
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors dark:hover:bg-blue-700"
        >
          {editingGoal ? 'Update Tujuan' : 'Tambah Tujuan'}
        </button>
        {editingGoal && (
          <button
            type="button"
            onClick={handleCancel}
            className="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition-colors dark:hover:bg-gray-600"
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
};

export default FinancialGoalsForm;