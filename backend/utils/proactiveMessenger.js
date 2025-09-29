// Proactive messaging module for WhatsApp bot
// Allows the bot to send messages proactively to users

let whatsappSocket = null;

class ProactiveMessenger {
  constructor() {
    this.whatsappSocket = null;
    this.authorizedNumbers = [
      '6282327835341', 
      '+6282327835341'
    ];
  }

  // Set the WhatsApp socket instance
  setSocket(sock) {
    this.whatsappSocket = sock;
  }

  // Send a proactive message to an authorized number
  async sendMessage(phoneNumber, message) {
    if (!this.whatsappSocket) {
      throw new Error('WhatsApp socket not initialized');
    }

    // Validate if the number is authorized
    const isAuthorized = this.authorizedNumbers.some(authNumber => 
      phoneNumber === authNumber || 
      phoneNumber === authNumber.replace('+', '') ||
      '+' + phoneNumber === authNumber
    );

    if (!isAuthorized) {
      throw new Error(`Unauthorized number: ${phoneNumber}`);
    }

    // Format phone number properly for Baileys (with @s.whatsapp.net)
    const formattedNumber = phoneNumber.startsWith('+') ? phoneNumber.substring(1) : phoneNumber;
    const fullNumber = `${formattedNumber}@s.whatsapp.net`;

    try {
      await this.whatsappSocket.sendMessage(fullNumber, { text: message });
      console.log(`Proactive message sent to ${fullNumber}: ${message}`);
      return true;
    } catch (error) {
      console.error(`Failed to send proactive message to ${fullNumber}:`, error);
      throw error;
    }
  }

  // Send scheduled notifications or reminders
  async sendScheduledNotification(phoneNumber, message) {
    return this.sendMessage(phoneNumber, message);
  }

  // Send daily summary
  async sendDailySummary(phoneNumber, summaryData) {
    const message = `🔔 Ringkasan Harian Anda:\n\n` +
      `📊 Total saldo: Rp ${summaryData.totalBalance?.toLocaleString('id-ID') || 'N/A'}\n` +
      `💸 Pengeluaran hari ini: Rp ${summaryData.dailyExpenses?.toLocaleString('id-ID') || '0'}\n` +
      `💰 Sisa anggaran makan: Rp ${summaryData.remainingFoodBudget?.toLocaleString('id-ID') || '0'}`;

    return this.sendMessage(phoneNumber, message);
  }

  // Send alerts for low balance
  async sendLowBalanceAlert(phoneNumber, currentBalance) {
    const message = `⚠️ Peringatan Saldo Rendah!\n\n` +
      `Saldo Anda saat ini adalah Rp ${currentBalance.toLocaleString('id-ID')}. ` +
      `Pertimbangkan untuk menambah saldo agar tetap bisa mengelola keuangan dengan baik.`;

    return this.sendMessage(phoneNumber, message);
  }

  // Send budget limit alert
  async sendBudgetLimitAlert(phoneNumber, category, used, limit) {
    const percentage = Math.round((used / limit) * 100);
    const message = `⚠️ Peringatan Anggaran ${category}!\n\n` +
      `Anda telah menggunakan ${percentage}% dari anggaran ${category} bulan ini. ` +
      `Sisa: Rp ${(limit - used).toLocaleString('id-ID')} dari total Rp ${limit.toLocaleString('id-ID')}.`;

    return this.sendMessage(phoneNumber, message);
  }
}

// Initialize singleton instance
const proactiveMessenger = new ProactiveMessenger();

module.exports = proactiveMessenger;