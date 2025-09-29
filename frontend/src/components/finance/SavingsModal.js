import React, { useState } from 'react';

const SavingsModal = ({ goal, accounts, onSave, onClose }) => {
  const [amount, setAmount] = useState('');
  const [sourceAccount, setSourceAccount] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});

  // Function to format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!amount) {
      newErrors.amount = 'Jumlah wajib diisi';
    } else if (isNaN(amount) || amount <= 0) {
      newErrors.amount = 'Jumlah harus angka positif';
    } else if (parseFloat(amount) > goal.target - goal.current) {
      newErrors.amount = `Jumlah melebihi sisa target: ${formatCurrency(goal.target - goal.current)}`;
    }

    if (!sourceAccount) {
      newErrors.sourceAccount = 'Akun sumber wajib dipilih';
    } else {
      const selectedAccount = accounts.find(acc => acc.name === sourceAccount);
      if (selectedAccount && parseFloat(amount) > selectedAccount.balance) {
        newErrors.amount = `Jumlah melebihi saldo akun: ${formatCurrency(selectedAccount.balance)}`;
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

    // Call the save function with the goal id, amount, source account, and notes
    onSave(goal.id, parseFloat(amount), sourceAccount, notes);
  };

  const handleAmountChange = (e) => {
    const value = e.target.value;
    setAmount(value);

    // Clear error when user starts typing
    if (errors.amount) {
      setErrors(prev => ({
        ...prev,
        amount: ''
      }));
    }
  };

  const handleAccountChange = (e) => {
    const value = e.target.value;
    setSourceAccount(value);

    // Clear error when user starts typing
    if (errors.sourceAccount) {
      setErrors(prev => ({
        ...prev,
        sourceAccount: ''
      }));
    }
  };

  const handleNotesChange = (e) => {
    const value = e.target.value;
    setNotes(value);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md dark:bg-gray-800">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-200">Tambah Tabungan ke "{goal.name}"</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500 dark:text-gray-400 dark:hover:text-gray-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                Jumlah Tabungan (Rp) *
              </label>
              <input
                type="number"
                name="amount"
                value={amount}
                onChange={handleAmountChange}
                className={`w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white ${errors.amount ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
                placeholder="0"
              />
              {errors.amount && <p className="text-red-500 text-xs mt-1 dark:text-red-400">{errors.amount}</p>}
              <p className="text-xs text-gray-500 mt-1 dark:text-gray-400">
                Sisa target: {formatCurrency(goal.target - goal.current)}
              </p>
            </div>

            {/* Source Account */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                Akun Sumber *
              </label>
              <select
                name="sourceAccount"
                value={sourceAccount}
                onChange={handleAccountChange}
                className={`w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white ${errors.sourceAccount ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
              >
                <option value="" className="dark:bg-gray-700 dark:text-white">Pilih akun</option>
                {accounts.map((account, index) => (
                  <option key={index} value={account.name} className="dark:bg-gray-700 dark:text-white">
                    {account.name} - {formatCurrency(account.balance)}
                  </option>
                ))}
              </select>
              {errors.sourceAccount && <p className="text-red-500 text-xs mt-1 dark:text-red-400">{errors.sourceAccount}</p>}
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                Catatan
              </label>
              <textarea
                name="notes"
                value={notes}
                onChange={handleNotesChange}
                className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                rows="3"
                placeholder="Tambahkan catatan (opsional)"
              ></textarea>
            </div>

            {/* Buttons */}
            <div className="flex justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 dark:hover:bg-blue-700"
              >
                Simpan Tabungan
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SavingsModal;