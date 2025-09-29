import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/transactions', label: 'Transaksi', icon: '📝' },
    { path: '/budgets', label: 'Anggaran', icon: '💰' },
    { path: '/goals', label: 'Tujuan', icon: '🎯' },
    { path: '/reports', label: 'Laporan', icon: '📈' },
    { path: '/settings', label: 'Pengaturan', icon: '⚙️' },
  ];

  return (
    <>
      {/* Backdrop for mobile when sidebar is open */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <div 
        className={`fixed top-0 left-0 h-full bg-blue-700 text-white z-30 transform transition-all duration-300 ease-in-out dark:bg-gray-800
          ${isOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'} 
          lg:relative lg:translate-x-0 ${isOpen ? 'lg:w-64' : 'lg:w-0 lg:overflow-hidden lg:static'}`}
      >
        <div className="p-4 border-b border-blue-600 flex items-center justify-between dark:border-gray-700">
          <h1 className="text-xl font-bold">Asisten Keuangan</h1>
          <button
            onClick={toggleSidebar}
            className="p-1 rounded-md text-white lg:hidden" // Only show close button on mobile
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        
        <nav className="p-2">
          <ul>
            {navItems.map((item, index) => (
              <li key={index}>
                <Link
                  to={item.path}
                  onClick={() => window.innerWidth < 1024 && toggleSidebar()} // Close sidebar on mobile after click
                  className={`flex items-center p-3 rounded-lg transition-colors ${
                    location.pathname === item.path 
                      ? 'bg-blue-800 text-white dark:bg-gray-700' 
                      : 'text-blue-100 hover:bg-blue-600 dark:text-gray-300 dark:hover:bg-gray-700'
                  }`}
                >
                  <span className="mr-3 text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        
        {/* Desktop close button - only show when sidebar is open on desktop */}
        <div className="absolute top-4 right-4 hidden lg:block">
          {isOpen && (
            <button
              onClick={toggleSidebar}
              className="p-1 rounded-md text-white hover:bg-blue-600 dark:text-gray-300 dark:hover:bg-gray-700 transition-all duration-300 ease-in-out"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default Sidebar;