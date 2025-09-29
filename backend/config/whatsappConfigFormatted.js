const { Boom } = require('@hapi/boom');
const { 
    default: makeWASocket, 
    useMultiFileAuthState, 
    fetchLatestBaileysVersion, 
    Browsers,
    DisconnectReason
} = require('@whiskeysockets/baileys');
const pino = require('pino');
const qrcode = require('qrcode');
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
                console.log('Scan the QR code below to connect to WhatsApp:');
                // Generate and display QR code in terminal
                qrcode.toString(qr, { type: 'terminal' }, (err, url) => {
                    if (err) {
                        console.error('Error generating QR code:', err);
                        return;
                    }
                    console.log(url);
                    console.log('QR code for WhatsApp connection generated above. Please scan with your WhatsApp app.');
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
            
            // Normalize phone number to Indonesian format (with +62)
            if (phoneNumber.startsWith('0')) {
                phoneNumber = '+62' + phoneNumber.substring(1);
            } else if (phoneNumber.startsWith('62')) {
                phoneNumber = '+' + phoneNumber;
            }
            
            console.log(`Received message from ${phoneNumber}: ${messageContent}`);
            
            // Check if the sender's number is in the authorized list
            const isAuthorized = whatsappSettings.authorizedNumbers.some(authNumber => 
                phoneNumber === authNumber || 
                phoneNumber.replace('+', '') === authNumber.replace('+', '')
            );
            
            if (!isAuthorized) {
                console.log(`Message received from unauthorized number: ${phoneNumber}`);
                console.log(`Authorized numbers: ${whatsappSettings.authorizedNumbers.join(', ')}`);
                
                sock.sendMessage(
                    phoneNumber, 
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
                            // Send reply back to WhatsApp
                            sock.sendMessage(phoneNumber, { text: data.message });
                        } else {
                            sock.sendMessage(phoneNumber, { text: 'Terjadi kesalahan saat memproses pesan Anda.' });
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