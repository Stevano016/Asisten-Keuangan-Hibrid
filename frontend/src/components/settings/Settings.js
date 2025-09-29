import React, { useState } from 'react';
import { userAPI } from '../../api';
import CategoryManagement from './CategoryManagement';
import AccountManagement from './AccountManagement';
import WhatsAppIntegration from './WhatsAppIntegration';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('categories');

  const handleLogout = async () => {
    try {
      await userAPI.logout();
    } catch (error) {
      // Even if the backend request fails, we want to clear the token and redirect
      console.error('Logout error:', error);
    } finally {
      // Remove token from localStorage and redirect to login
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 dark:text-white">Pengaturan</h1>
        
        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8 dark:border-gray-700">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('categories')}
              className={`py-4 px-1 text-sm font-medium border-b-2 ${
                activeTab === 'categories'
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:border-gray-500'
              }`}
            >
              Manajemen Kategori
            </button>
            <button
              onClick={() => setActiveTab('accounts')}
              className={`py-4 px-1 text-sm font-medium border-b-2 ${
                activeTab === 'accounts'
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:border-gray-500'
              }`}
            >
              Manajemen Akun
            </button>
            <button
              onClick={() => setActiveTab('whatsapp')}
              className={`py-4 px-1 text-sm font-medium border-b-2 ${
                activeTab === 'whatsapp'
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:border-gray-500'
              }`}
            >
              Integrasi WhatsApp
            </button>
            <button
              onClick={() => setActiveTab('account')}
              className={`py-4 px-1 text-sm font-medium border-b-2 ${
                activeTab === 'account'
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:border-gray-500'
              }`}
            >
              Akun
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
          {activeTab === 'categories' && <CategoryManagement />}
          {activeTab === 'accounts' && <AccountManagement />}
          {activeTab === 'whatsapp' && <WhatsAppIntegration />}
          {activeTab === 'account' && (
            <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Pengaturan Akun</h2>
              <div className="flex flex-col items-start">
                <div className="mb-4">
                  <p className="text-gray-600 dark:text-gray-300 mb-2">Anda sedang login ke sistem.</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">Token otentikasi disimpan di browser Anda.</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-md transition-colors dark:bg-red-700 dark:hover:bg-red-800"
                >
                  Keluar dari Aplikasi
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;