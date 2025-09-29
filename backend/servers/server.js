const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('../config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection and sync
db.authenticate()
  .then(() => {
    console.log('MySQL database connected');
    // Sync database models to create tables if they don't exist
    return db.sync();
  })
  .then(() => {
    console.log('Database models synchronized');
  })
  .catch(err => console.error('MySQL connection error:', err));

// Routes
app.use('/api/users', require('../api/routes/users'));
app.use('/api/accounts', require('../api/routes/accounts'));
app.use('/api/transactions', require('../api/routes/transactions'));
app.use('/api/financial-goals', require('../api/routes/financial-goals'));
app.use('/api/budgets', require('../api/routes/budgets'));
app.use('/api/reports', require('../api/routes/reports'));
app.use('/api/dashboard', require('../api/routes/dashboard'));
app.use('/api/whatsapp', require('../api/routes/whatsapp'));
app.use('/api/whatsapp-integration', require('../api/routes/whatsappIntegration'));
app.use('/api/whatsapp-connection', require('../api/routes/whatsappIntegrationEndpoints'));

// Basic route
app.get('/', (req, res) => {
  res.send('Asisten Keuangan API is running...');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;