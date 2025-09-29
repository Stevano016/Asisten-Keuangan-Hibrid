import React, { useState, useEffect } from 'react';
import { accountAPI } from '../../api';

const AccountManagement = () => {
  const [accounts, setAccounts] = useState([]);
  const [editingAccount, setEditingAccount] = useState(null);
  const [newAccount, setNewAccount] = useState({
    name: '',
    type: 'cash', // cash, bank, digital_wallet
    balance: 0,
    isActive: true
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  // Fetch accounts from API
  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        setLoading(true);
        const response = await accountAPI.getAccounts();
        setAccounts(response.data.data);
      } catch (error) {
        console.error('Error fetching accounts:', error);
        alert('Error loading accounts: ' + error.response?.data?.message || error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAccounts();
  }, []);

  const validateAccount = (accountData) => {
    const newErrors = {};

    if (!accountData.name.trim()) {
      newErrors.name = 'Nama akun wajib diisi';
    } else {
      // Check for duplicate account names
      const duplicate = accounts.find(
        a => a.name.toLowerCase() === accountData.name.toLowerCase() && 
        (!editingAccount || a.id !== editingAccount.id)
      );

      if (duplicate) {
        newErrors.name = 'Akun dengan nama ini sudah ada';
      }
    }

    if (!accountData.balance && accountData.balance !== 0) {
      newErrors.balance = 'Saldo wajib diisi';
    } else if (isNaN(accountData.balance) || accountData.balance < 0) {
      newErrors.balance = 'Saldo harus angka positif';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddAccount = async () => {
    if (!validateAccount(newAccount)) return;

    try {
      const response = await accountAPI.createAccount({
        ...newAccount,
        balance: parseFloat(newAccount.balance)
      });
      
      setAccounts([response.data.data, ...accounts]);
      setNewAccount({
        name: '',
        type: 'cash',
        balance: 0,
        isActive: true
      });
    } catch (error) {
      console.error('Error adding account:', error);
      alert('Error adding account: ' + error.response?.data?.message || error.message);
    }
  };

  const handleEditAccount = (account) => {
    setEditingAccount(account);
    setNewAccount({
      name: account.name,
      type: account.type,
      balance: account.balance,
      isActive: account.isActive
    });
  };

  const handleUpdateAccount = async () => {
    if (!validateAccount(newAccount)) return;

    try {
      const response = await accountAPI.updateAccount(editingAccount.id, {
        ...newAccount,
        balance: parseFloat(newAccount.balance)
      });
      
      setAccounts(
        accounts.map(a => 
          a.id === editingAccount.id 
            ? response.data.data
            : a
        )
      );
      
      setEditingAccount(null);
      setNewAccount({
        name: '',
        type: 'cash',
        balance: 0,
        isActive: true
      });
    } catch (error) {
      console.error('Error updating account:', error);
      alert('Error updating account: ' + error.response?.data?.message || error.message);
    }
  };

  const handleCancelEdit = () => {
    setEditingAccount(null);
    setNewAccount({
      name: '',
      type: 'cash',
      balance: 0,
      isActive: true
    });
    setErrors({});
  };

  const handleDeleteAccount = async (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus akun ini?')) {
      try {
        await accountAPI.deleteAccount(id);
        setAccounts(accounts.filter(a => a.id !== id));
      } catch (error) {
        console.error('Error deleting account:', error);
        alert('Error deleting account: ' + error.response?.data?.message || error.message);
      }
    }
  };

  const handleToggleAccountStatus = async (id) => {
    try {
      const response = await accountAPI.toggleAccountStatus(id);
      setAccounts(
        accounts.map(a => 
          a.id === id 
            ? response.data.data
            : a
        )
      );
    } catch (error) {
      console.error('Error toggling account status:', error);
      alert('Error updating account status: ' + error.response?.data?.message || error.message);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getAccountTypeLabel = (type) => {
    switch (type) {
      case 'cash': return 'Tunai';
      case 'bank': return 'Bank';
      case 'digital_wallet': return 'Dompet Digital';
      default: return type;
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Manajemen Akun</h2>

      {/* Add/Edit Account Form */}
      <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-700">
        <h3 className="font-medium text-gray-700 mb-3 dark:text-gray-300">
          {editingAccount ? 'Edit Akun' : 'Tambah Akun Baru'}
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="text"
            value={newAccount.name}
            onChange={(e) => setNewAccount({...newAccount, name: e.target.value})}
            placeholder="Nama akun"
            className={`p-2 border rounded-md dark:bg-gray-600 dark:border-gray-500 dark:text-white ${errors.name ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-gray-500'}`}
          />
          
          <select
            value={newAccount.type}
            onChange={(e) => setNewAccount({...newAccount, type: e.target.value})}
            className="p-2 border border-gray-300 rounded-md dark:bg-gray-600 dark:border-gray-500 dark:text-white"
          >
            <option value="cash" className="dark:bg-gray-600 dark:text-white">Tunai</option>
            <option value="bank" className="dark:bg-gray-600 dark:text-white">Bank</option>
            <option value="digital_wallet" className="dark:bg-gray-600 dark:text-white">Dompet Digital</option>
          </select>
          
          <input
            type="number"
            value={newAccount.balance}
            onChange={(e) => setNewAccount({...newAccount, balance: e.target.value})}
            placeholder="Saldo awal"
            className={`p-2 border rounded-md dark:bg-gray-600 dark:border-gray-500 dark:text-white ${errors.balance ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-gray-500'}`}
          />
          
          <div className="flex items-center">
            <label className="flex items-center cursor-pointer dark:text-gray-300">
              <input
                type="checkbox"
                checked={newAccount.isActive}
                onChange={(e) => setNewAccount({...newAccount, isActive: e.target.checked})}
                className="form-checkbox h-4 w-4 text-blue-600 dark:bg-gray-600"
              />
              <span className="ml-2 text-gray-700 dark:text-gray-300">Aktif</span>
            </label>
          </div>
        </div>
        
        <div className="flex space-x-3 mt-3">
          <button
            onClick={editingAccount ? handleUpdateAccount : handleAddAccount}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 dark:hover:bg-blue-700"
          >
            {editingAccount ? 'Update Akun' : 'Tambah Akun'}
          </button>
          
          {editingAccount && (
            <button
              onClick={handleCancelEdit}
              className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 dark:hover:bg-gray-600"
            >
              Batal
            </button>
          )}
        </div>
        
        {(errors.name || errors.balance) && (
          <div className="mt-2">
            {errors.name && <p className="text-red-500 text-sm dark:text-red-400">{errors.name}</p>}
            {errors.balance && <p className="text-red-500 text-sm dark:text-red-400">{errors.balance}</p>}
          </div>
        )}
      </div>

      {/* Accounts List */}
      <div>
        <h3 className="font-medium text-gray-700 mb-3 dark:text-gray-300">Daftar Akun</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Nama</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Tipe</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Saldo</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Status</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
              {accounts.map((account) => (
                <tr key={account.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-200">{account.name}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="text-sm text-gray-500 dark:text-gray-400">{getAccountTypeLabel(account.type)}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-200">{formatCurrency(account.balance)}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      account.isActive ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                    }`}>
                      {account.isActive ? 'Aktif' : 'Tidak Aktif'}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={() => handleToggleAccountStatus(account.id)}
                        className={`px-2 py-1 rounded text-xs ${
                          account.isActive 
                            ? 'bg-red-100 text-red-800 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-300 dark:hover:bg-red-800/30' 
                            : 'bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-300 dark:hover:bg-green-800/30'
                        }`}
                      >
                        {account.isActive ? 'Nonaktif' : 'Aktifkan'}
                      </button>
                      <button
                        onClick={() => handleEditAccount(account)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteAccount(account.id)}
                        className="text-red-600 hover:text-red-900 ml-2 dark:text-red-400 dark:hover:text-red-300"
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AccountManagement;