// WhatsApp configuration file
// Store authorized phone numbers and other settings

module.exports = {
  // The number that will be used by the bot to send messages
  botNumber: '6282327835341',
  
  // Whether to allow messages from any number (true) or restrict to specific numbers (false)
  allowAllSenders: true,
  
  // If allowAllSenders is false, specify the authorized sender numbers
  authorizedNumbers: [
    // Example: 
    // '+6285123456789',
    // '6285123456789'
  ],
  
  // Timeouts and other settings
  messageTimeout: 30000, // 30 seconds
  
  // Other configurations
  qrTimeout: 120000, // 2 minutes to scan QR
  reconnectDelay: 5000, // 5 seconds delay between reconnection attempts
  maxReconnectionAttempts: 10
};