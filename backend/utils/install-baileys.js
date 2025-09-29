#!/usr/bin/env node

const { exec } = require('child_process');
const fs = require('fs');

console.log('Installing Baileys and related dependencies...');

// Command to install the required packages
const installCommand = 'npm install @whiskeysockets/baileys pino qrcode qr-image @hapi/boom';

exec(installCommand, (error, stdout, stderr) => {
  if (error) {
    console.error(`Installation error: ${error.message}`);
    return;
  }
  
  if (stderr) {
    console.error(`Installation stderr: ${stderr}`);
    return;
  }
  
  console.log(`Installation output: ${stdout}`);
  console.log('Baileys and related dependencies installed successfully!');
  
  // Create a simple startup script
  const startupScript = `#!/usr/bin/env node

// This script starts the server with WhatsApp integration
console.log('Starting Asisten Keuangan with WhatsApp integration...');
console.log('Make sure to scan the QR code that will appear in the terminal to connect your WhatsApp account.');

require('./server-whatsapp');
`;

  fs.writeFileSync('start-whatsapp.js', startupScript);
  console.log('Created start-whatsapp.js script for running the server with WhatsApp integration');
});