const { Boom } = require('@hapi/boom');
const { 
    default: makeWASocket, 
    useMultiFileAuthState, 
    fetchLatestBaileysVersion, 
    Browsers,
    DisconnectReason
} = require('@whiskeysockets/baileys');
const pino = require('pino');
const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');
const whatsappSettings = require('./whatsappSettings');

module.exports = {
    setupWhatsAppConnection: async (app) => {
        // Set up WhatsApp connection using Baileys
        const { state, saveCreds } = await useMultiFileAuthState('./whatsapp_auth');
        
        const { version } = await fetchLatestBaileysVersion();
        
        const sock = makeWASocket({
            version,
            logger: pino({ level: 'silent' }), // You might need to install pino
            printQRInTerminal: false, // Disable default QR printing
            browser: Browsers.baileys('Desktop'),
            auth: state
        });
        
        // Handle connection updates
        sock.ev.on('connection.update', (update) => {
            const { connection, lastDisconnect, qr } = update;
            
            if (qr) {
                console.log('QR code received. Generating QR code image...');
                
                // Generate QR code as image file
                const qrPath = path.join(__dirname, '../whatsapp-qr.png');
                
                QRCode.toFile(qrPath, qr, {
                    width: 400,
                    margin: 4,
                    color: {
                        dark: '#000000',
                        light: '#ffffff'
                    }
                }, (err) => {
                    if (err) {
                        console.error('Error generating QR code image:', err);
                        // Fallback to terminal QR if image generation fails
                        QRCode.toString(qr, { type: 'terminal' }, (err, url) => {
                            if (err) {
                                console.error('Error generating terminal QR:', err);
                                return;
                            }
                            console.log(url);
                        });
                    } else {
                        console.log('QR code saved to:', qrPath);
                        console.log('Please scan the QR code file whatsapp-qr.png with your WhatsApp app.');
                        console.log('The QR code file is located at:', qrPath);
                    }
                });
            }
            
            if (connection === 'close') {
                const shouldReconnect = (lastDisconnect?.error)?.output?.statusCode !== DisconnectReason.loggedOut;
                console.log('Connection closed. Reconnecting:', shouldReconnect);
                
                if (shouldReconnect) {
                    module.exports.setupWhatsAppConnection(app);
                }
            }
            
            if (connection === 'open') {
                console.log('WhatsApp connected successfully!');
            }
        });
        
        // Handle credentials update
        sock.ev.on('creds.update', saveCreds);
        
        // Handle incoming messages
        sock.ev.on('messages.upsert', async (m) => {
            // Only process new messages (not history)
            if (m.type !== 'notify') return;
            
            const message = m.messages[0];
            let phoneNumber = message.key.remoteJid; // This will be the sender's number
            const messageContent = message.message?.conversation || 
                                  message.message?.extendedTextMessage?.text || 
                                  '';
            
            // Skip if no message content
            if (!messageContent) return;
            
            // Extract just the number part from Baileys format (e.g., 62823xxxxx@s.whatsapp.net)
            const originalPhoneNumber = phoneNumber;
            const cleanPhoneNumber = phoneNumber.split('@')[0]; // Extract just the number part without @s.whatsapp.net
            
            console.log(`Received message from ${originalPhoneNumber}: ${messageContent}`);
            
            // Check if the sender's number is in the authorized list
            const isAuthorized = whatsappSettings.authorizedNumbers.some(authNumber => 
                cleanPhoneNumber === authNumber || 
                cleanPhoneNumber === authNumber.replace('+', '') ||
                '+' + cleanPhoneNumber === authNumber
            );
            
            if (!isAuthorized) {
                console.log(`Message received from unauthorized number: ${originalPhoneNumber}`);
                console.log(`Authorized numbers: ${whatsappSettings.authorizedNumbers.join(', ')}`);
                
                sock.sendMessage(
                    originalPhoneNumber, 
                    { 
                        text: 'Nomor ini tidak terdaftar untuk menggunakan Asisten Keuangan. Silakan hubungi administrator.' 
                    }
                );
                return;
            }
            
            // Process the message using your existing WhatsApp controller
            try {
                // This is a simplified request/response object
                const mockReq = {
                    body: { 
                        message: messageContent, 
                        from: phoneNumber 
                    },
                    userId: 1 // default user ID, in real implementation this should be derived from phoneNumber
                };
                
                const mockRes = {
                    status: (code) => {
                        mockRes.statusCode = code;
                        return mockRes;
                    },
                    json: (data) => {
                        console.log('Response to WhatsApp:', data);
                        
                        if (data.success && data.message) {
                            // Send reply back to WhatsApp using the original format
                            sock.sendMessage(originalPhoneNumber, { text: data.message });
                        } else {
                            sock.sendMessage(originalPhoneNumber, { text: 'Terjadi kesalahan saat memproses pesan Anda.' });
                        }
                    }
                };
                
                // Import the controller function to handle the message
                const { processWhatsAppMessage } = require('../api/controllers/WhatsAppController');
                
                // Call the function with our mock request/response
                await processWhatsAppMessage(mockReq, mockRes);
                
            } catch (error) {
                console.error('Error processing message:', error);
                sock.sendMessage(phoneNumber, { text: 'Terjadi kesalahan saat memproses pesan Anda.' });
            }
        });
        
        return sock;
    }
};