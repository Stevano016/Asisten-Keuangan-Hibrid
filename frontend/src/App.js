import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './components/contexts/ThemeContext';
import Dashboard from './components/dashboard/Dashboard';
import TransactionManagement from './components/finance/TransactionManagement';
import BudgetManagement from './components/finance/BudgetManagement';
import FinancialGoals from './components/finance/FinancialGoals';
import ReportsAndAnalysis from './components/reports/ReportsAndAnalysis';
import Settings from './components/settings/Settings';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Layout from './components/layout/Layout';
import ApiTest from './components/dashboard/ApiTest'; // Tambahkan komponen test
import './App.css';

function App() {
  // For demo purposes, we'll assume the user is logged in by default
  // In a real app, you'd check if there's a valid token in localStorage
  const isAuthenticated = true; // This would be determined by checking for a valid auth token

  // Protected Route Component
  const ProtectedRoute = ({ children }) => {
    return isAuthenticated ? children : <Navigate to="/login" />;
  };

  return (
    <ThemeProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes - No layout (no navbar) */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected Routes with Layout (includes navbar) */}
            <Route path="/" element={
              <ProtectedRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/api-test" element={ // Tambahkan route untuk test
              <ProtectedRoute>
                <Layout>
                  <ApiTest />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/transactions" element={
              <ProtectedRoute>
                <Layout>
                  <TransactionManagement />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/budgets" element={
              <ProtectedRoute>
                <Layout>
                  <BudgetManagement />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/goals" element={
              <ProtectedRoute>
                <Layout>
                  <FinancialGoals />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/reports" element={
              <ProtectedRoute>
                <Layout>
                  <ReportsAndAnalysis />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/settings" element={
              <ProtectedRoute>
                <Layout>
                  <Settings />
                </Layout>
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;