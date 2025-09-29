// Scheduler untuk pengingat dan notifikasi proaktif
// Contoh penggunaan proactive messaging

const proactiveMessenger = require('../utils/proactiveMessenger');
const { getCurrentBalance } = require('../api/controllers/DashboardController');
const { getTodayExpenses } = require('../api/controllers/DashboardController');
const { getRemainingBudget } = require('../api/controllers/DashboardController');

// Simulasi request object untuk testing
const mockReq = {
  userId: 1 // default user ID
};

// Fungsi untuk mendapatkan ringkasan harian
async function getDailySummary() {
  try {
    // Ini adalah fungsi mock karena kita tidak bisa memanggil fungsi async langsung di sini
    // Dalam implementasi sebenarnya, kita harus mengimplementasikan ini sesuai kebutuhan
    return {
      totalBalance: 1575000,
      dailyExpenses: 75000,
      remainingFoodBudget: 450000
    };
  } catch (error) {
    console.error('Error getting daily summary:', error);
    return {
      totalBalance: 0,
      dailyExpenses: 0,
      remainingFoodBudget: 0
    };
  }
}

// Scheduler untuk pengingat harian
function setupDailyReminders() {
  // Waktu dalam milidetik: 1 detik = 1000ms, 1 menit = 60000ms, 1 jam = 3600000ms
  const MS_PER_MINUTE = 60000;
  
  // Kirim pengingat harian (misalnya setiap hari pukul 09:00)
  setInterval(async () => {
    const now = new Date();
    // Hanya kirim jika jam 09:00
    if (now.getHours() === 9 && now.getMinutes() === 0) {
      try {
        const summary = await getDailySummary();
        await proactiveMessenger.sendDailySummary('6282327835341', summary);
      } catch (error) {
        console.error('Error sending daily reminder:', error);
      }
    }
  }, 10 * MS_PER_MINUTE); // Cek setiap 10 menit apakah waktunya kirim pengingat
  
  // Contoh: Kirim pesan proaktif saat saldo rendah
  // Ini hanya contoh dan dalam implementasi sebenarnya akan dicek secara berkala
  setInterval(async () => {
    // Simulasi pengecekan saldo rendah
    // Dalam implementasi sebenarnya, ini akan dilakukan secara berkala
    console.log('Checking for low balance...');
  }, 30 * MS_PER_MINUTE); // Cek setiap 30 menit
  
  console.log('Daily reminder scheduler started');
}

// Contoh fungsi untuk mengirim pesan proaktif secara manual
async function sendProactiveMessageExample() {
  try {
    await proactiveMessenger.sendMessage('6282327835341', 
      '👋 Halo! Ini adalah contoh pesan proaktif dari Asisten Keuangan. ' +
      'Anda dapat mengirimkan perintah seperti "saldo berapa?" atau "sisa budget makan?"'
    );
  } catch (error) {
    console.error('Error sending proactive message:', error);
  }
}

// Fungsi untuk mengirim pengingat anggaran
async function checkAndSendBudgetAlerts() {
  // Ini akan dicek secara berkala dalam implementasi sebenarnya
  console.log('Checking budget limits...');
  
  // Contoh: jika sudah menggunakan 80% dari anggaran makanan
  try {
    await proactiveMessenger.sendBudgetLimitAlert('6282327835341', 'Makanan', 800000, 1000000);
  } catch (error) {
    console.error('Error sending budget alert:', error);
  }
}

module.exports = {
  setupDailyReminders,
  sendProactiveMessageExample,
  checkAndSendBudgetAlerts
};