import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import ThemeToggle from '../utils/ThemeToggle';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close sidebar when resizing to large screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden dark:bg-gray-900">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      
      {/* Main content area */}
      <div className={`flex-1 flex flex-col overflow-hidden transition-all duration-300 ease-in-out ${sidebarOpen ? 'md:ml-0' : ''}`}>
        {/* Top navbar - only show hamburger on mobile when sidebar is closed */}
        <header className="bg-white shadow-sm z-10 flex-shrink-0 transition-all duration-300 ease-in-out dark:bg-gray-800">
          <div className="flex items-center justify-between p-4">
            <button
              onClick={toggleSidebar}
              className={`p-2 rounded-md text-gray-700 transition-opacity duration-300 ease-in-out ${sidebarOpen ? 'lg:hidden' : ''} dark:text-gray-300`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
            <div className="text-xl font-bold text-gray-800 dark:text-white">
              Asisten Keuangan
            </div>
            <div className="flex items-center">
              <ThemeToggle />
            </div>
          </div>
        </header>
        
        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 transition-all duration-300 ease-in-out bg-gray-50 dark:bg-gray-900">
          <div className="w-full max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;