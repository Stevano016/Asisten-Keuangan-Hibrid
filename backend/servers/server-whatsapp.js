const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('../config/db');

// Import the WhatsApp configuration
const { setupWhatsAppConnection } = require('../config/whatsappConfigProxy');

const app = express();
// Use specific port for WhatsApp server, ignore environment variable
const PORT = 5002;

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
app.use('/api/proactive', require('../api/routes/proactiveMessages'));
app.use('/api/whatsapp-integration', require('../api/routes/whatsappIntegration'));
app.use('/api/whatsapp-connection', require('../api/routes/whatsappIntegrationEndpoints'));

// Basic route
app.get('/', (req, res) => {
  res.send('Asisten Keuangan API is running...');
});

// Start the Express server
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Setup WhatsApp connection after the server starts
setupWhatsAppConnection(app)
  .then((whatsappSocket) => {
    console.log('WhatsApp connection established');
    console.log('Authorized sender number: +6282327835341');
    console.log('Only messages from this number will be processed');
  })
  .catch((error) => {
    console.error('Failed to establish WhatsApp connection:', error);
  });

// Export the app for testing or other uses
module.exports = app;