// Proxy pesan untuk mensimulasikan percakapan dari nomor bot
// Digunakan ketika kita ingin mensimulasikan bahwa nomor bot (6282327835341) yang merespons

class MessageProxy {
  constructor() {
    // Nomor admin yang scan QR
    this.adminNumber = '6281575817391';
    // Nomor bot virtual
    this.botNumber = '6282327835341';
    // Status percakapan
    this.conversationStatus = new Map(); // Untuk menyimpan konteks percakapan
  }

  // Fungsi untuk menangani pesan dari admin ke bot
  async handleAdminMessage(sock, adminMessage, originalPhoneNumber) {
    // Asumsikan admin mengirim pesan ke nomor bot
    // Format: [nomor_tujuan] pesan
    const messageText = adminMessage.trim();
    
    // Cek apakah pesan adalah perintah untuk mengirim ke nomor tertentu
    const targetNumberMatch = messageText.match(/^(\+\d+|\d+):\s*(.*)/);
    
    if (targetNumberMatch) {
      // Format pesan: 62812345678: halo bot
      const targetNumber = targetNumberMatch[1];
      const actualMessage = targetNumberMatch[2];
      
      // Proses pesan seperti permintaan dari nomor target ke bot
      return await this.processVirtualBotResponse(sock, targetNumber, actualMessage, originalPhoneNumber);
    } else {
      // Jika bukan perintah khusus, kirimkan ke nomor default (simulasi kirim ke bot)
      return await this.processVirtualBotResponse(sock, this.botNumber, messageText, originalPhoneNumber);
    }
  }

  async processVirtualBotResponse(sock, targetNumber, messageFromTarget, adminPhoneNumber) {
    // Simulasi bahwa pesan datang dari target number ke bot
    console.log(`Simulating: ${targetNumber} sends to bot: ${messageFromTarget}`);
    
    try {
      // Proses pesan seperti biasa menggunakan controller utama
      const mockReq = {
        body: { 
          message: messageFromTarget, 
          from: targetNumber 
        },
        userId: 1 // default user ID
      };
      
      let responseText = '';
      let responseSuccess = false;
      
      const mockRes = {
        status: (code) => {
          mockRes.statusCode = code;
          return mockRes;
        },
        json: (data) => {
          if (data.success && data.message) {
            responseText = data.message;
            responseSuccess = true;
          } else {
            responseText = 'Terjadi kesalahan saat memproses pesan Anda.';
            responseSuccess = false;
          }
        }
      };
      
      // Import controller untuk memproses pesan
      const { processWhatsAppMessage } = require('../api/controllers/WhatsAppController');
      
      await processWhatsAppMessage(mockReq, mockRes);
      
      // Kirim balik respon ke admin seolah-olah dari nomor bot
      const botResponseMessage = `🤖 BALASAN DARI ${this.botNumber}:\n\n${responseText}`;
      await sock.sendMessage(adminPhoneNumber, { text: botResponseMessage });
      
      console.log(`Sent response from virtual bot to admin: ${responseText}`);
      
      return { success: responseSuccess, response: responseText };
    } catch (error) {
      console.error('Error processing virtual bot response:', error);
      
      const errorMessage = `🤖 ERROR DARI ${this.botNumber}:\n\nTerjadi kesalahan saat memproses pesan Anda.`;
      await sock.sendMessage(adminPhoneNumber, { text: errorMessage });
      
      return { success: false, response: 'Error' };
    }
  }

  // Fungsi untuk mengecek apakah pesan datang dari admin
  isAdminNumber(phoneNumber) {
    const cleanNumber = phoneNumber.split('@')[0];
    return cleanNumber === this.adminNumber || 
           '+' + cleanNumber === this.adminNumber || 
           cleanNumber === '+' + this.adminNumber;
  }
  
  // Fungsi untuk mengecek apakah pesan ditujukan ke bot (dalam simulasi)
  isBotNumber(phoneNumber) {
    const cleanNumber = phoneNumber.split('@')[0];
    return cleanNumber === this.botNumber || 
           '+' + cleanNumber === this.botNumber || 
           cleanNumber === '+' + this.botNumber;
  }
}

const messageProxy = new MessageProxy();
module.exports = messageProxy;