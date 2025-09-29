import React, { useState, useEffect } from 'react';

const TransactionForm = ({ onSubmit, editingTransaction, onCancel }) => {
  const [formData, setFormData] = useState({
    description: '',
    date: '',
    amount: '',
    type: 'expense',
    category: '',
    account: '',
    notes: '',
    receipt: null
  });

  const [errors, setErrors] = useState({});
  const [previewUrl, setPreviewUrl] = useState('');

  // Populate form when editing
  useEffect(() => {
    if (editingTransaction) {
      setFormData({
        description: editingTransaction.description || '',
        date: editingTransaction.date || '',
        amount: Math.abs(editingTransaction.amount) || '',
        type: editingTransaction.type || 'expense',
        category: editingTransaction.category || '',
        account: editingTransaction.account || '',
        notes: editingTransaction.notes || '',
        receipt: null
      });
      
      // In a real app, we might want to show the existing receipt
      setPreviewUrl('');
    } else {
      // Reset form for new transaction
      setFormData({
        description: '',
        date: '',
        amount: '',
        type: 'expense',
        category: '',
        account: '',
        notes: '',
        receipt: null
      });
      setPreviewUrl('');
      setErrors({});
    }
  }, [editingTransaction]);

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

  const handleReceiptChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        receipt: file
      }));

      // Create preview URL for the image
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.description.trim()) {
      newErrors.description = 'Deskripsi wajib diisi';
    }

    if (!formData.date) {
      newErrors.date = 'Tanggal wajib diisi';
    }

    if (!formData.amount) {
      newErrors.amount = 'Jumlah wajib diisi';
    } else {
      const amountValue = parseFloat(formData.amount);
      if (isNaN(amountValue) || amountValue <= 0) {
        newErrors.amount = 'Jumlah harus angka positif';
      }
    }

    if (!formData.category.trim()) {
      newErrors.category = 'Kategori wajib diisi';
    }

    if (!formData.account.trim()) {
      newErrors.account = 'Akun wajib diisi';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Prepare transaction data - selalu kirim nilai positif
    const amountValue = Math.abs(parseFloat(formData.amount));
    
    // Validasi tambahan untuk memastikan amount > 0
    if (amountValue <= 0) {
      setErrors(prev => ({ ...prev, amount: 'Jumlah harus lebih besar dari 0' }));
      return;
    }
    
    const transactionData = {
      ...formData,
      amount: amountValue, // Selalu kirim nilai positif
      receipt: formData.receipt ? formData.receipt.name : null
    };

    console.log('Submitting transaction data:', transactionData);
    onSubmit(transactionData);
  };

  const handleCancel = () => {
    setPreviewUrl('');
    setErrors({});
    if (onCancel) {
      onCancel();
    }
  };

  // Common category options
  const categoryOptions = [
    'Makanan', 'Transportasi', 'Tagihan', 'Belanja', 
    'Kesehatan', 'Pendidikan', 'Hiburan', 'Lainnya',
    'Gaji', 'Bonus', 'Investasi', 'Hadiah'
  ];

  // Common account options
  const accountOptions = [
    'Dompet', 'Bank BCA', 'Bank Mandiri', 'Bank BRI', 
    'E-Wallet', 'Bank BNI', 'Bank BTN', 'Lainnya'
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Deskripsi *</label>
        <input
          type="text"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className={`w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white ${errors.description ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
          placeholder="Deskripsi transaksi"
        />
        {errors.description && <p className="text-red-500 text-xs mt-1 dark:text-red-400">{errors.description}</p>}
      </div>

      {/* Date */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Tanggal *</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className={`w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white ${errors.date ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
        />
        {errors.date && <p className="text-red-500 text-xs mt-1 dark:text-red-400">{errors.date}</p>}
      </div>

      {/* Amount */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Jumlah (Rp) *</label>
        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          className={`w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white ${errors.amount ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
          placeholder="0"
        />
        {errors.amount && <p className="text-red-500 text-xs mt-1 dark:text-red-400">{errors.amount}</p>}
      </div>

      {/* Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Tipe</label>
        <div className="flex space-x-4">
          <label className="inline-flex items-center dark:text-gray-300">
            <input
              type="radio"
              name="type"
              value="expense"
              checked={formData.type === 'expense'}
              onChange={handleChange}
              className="form-radio h-4 w-4 text-red-600 dark:bg-gray-700"
            />
            <span className="ml-2 text-gray-700 dark:text-gray-300">Pengeluaran</span>
          </label>
          <label className="inline-flex items-center dark:text-gray-300">
            <input
              type="radio"
              name="type"
              value="income"
              checked={formData.type === 'income'}
              onChange={handleChange}
              className="form-radio h-4 w-4 text-green-600 dark:bg-gray-700"
            />
            <span className="ml-2 text-gray-700 dark:text-gray-300">Pemasukan</span>
          </label>
        </div>
      </div>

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

      {/* Account */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Akun *</label>
        <select
          name="account"
          value={formData.account}
          onChange={handleChange}
          className={`w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white ${errors.account ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
        >
          <option value="" className="dark:bg-gray-700 dark:text-white">Pilih akun</option>
          {accountOptions.map((account, index) => (
            <option key={index} value={account} className="dark:bg-gray-700 dark:text-white">{account}</option>
          ))}
        </select>
        {errors.account && <p className="text-red-500 text-xs mt-1 dark:text-red-400">{errors.account}</p>}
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

      {/* Receipt */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Foto Struk</label>
        <input
          type="file"
          name="receipt"
          accept="image/*"
          onChange={handleReceiptChange}
          className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
        {previewUrl && (
          <div className="mt-2">
            <img 
              src={previewUrl} 
              alt="Preview" 
              className="max-w-full h-32 object-contain border rounded-md dark:border-gray-600"
            />
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="flex space-x-3 pt-2">
        <button
          type="submit"
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors dark:hover:bg-blue-700"
        >
          {editingTransaction ? 'Update Transaksi' : 'Tambah Transaksi'}
        </button>
        {editingTransaction && (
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

export default TransactionForm;