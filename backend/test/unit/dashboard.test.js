// Test endpoint dashboard tersedia
const express = require('express');
const request = require('supertest');

// Import routes untuk memastikan semuanya terdaftar dengan benar
const userRoutes = require('./api/routes/users');
const accountRoutes = require('./api/routes/accounts');
const transactionRoutes = require('./api/routes/transactions');
const financialGoalRoutes = require('./api/routes/financial-goals');
const reportRoutes = require('./api/routes/reports');
const dashboardRoutes = require('./api/routes/dashboard');

// Buat aplikasi express sederhana hanya untuk testing
const app = express();
app.use(express.json());

// Daftarkan semua routes
app.use('/api/users', userRoutes);
app.use('/api/accounts', accountRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/financial-goals', financialGoalRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Tambahkan route dasar
app.get('/', (req, res) => {
  res.send('Asisten Keuangan API is running...');
});

// Test untuk memastikan endpoint dashboard tersedia
describe('Dashboard API Endpoints', () => {
  it('should have dashboard summary endpoint', (done) => {
    request(app)
      .get('/api/dashboard/summary')
      .then(response => {
        // Harus mendapatkan 401 karena memerlukan auth
        expect(response.status).toBe(401);
        done();
      })
      .catch(done);
  });

  it('should have dashboard charts endpoint', (done) => {
    request(app)
      .get('/api/dashboard/charts')
      .then(response => {
        // Harus mendapatkan 401 karena memerlukan auth
        expect(response.status).toBe(401);
        done();
      })
      .catch(done);
  });
});

// Ekspor app untuk digunakan dalam testing
module.exports = app;