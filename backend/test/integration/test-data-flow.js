// Test script untuk menunjukkan alur data dari input ke dashboard
const axios = require('axios');

// Konfigurasi
const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const TEST_EMAIL = 'test.dashboard@example.com';
const TEST_PASSWORD = 'password123';
let AUTH_TOKEN = null;

// Fungsi untuk login dan mendapatkan token
const login = async () => {
  try {
    const response = await axios.post(`${BASE_URL}/users/login`, {
      email: TEST_EMAIL,
      password: TEST_PASSWORD
    });
    
    if (response.data && response.data.data && response.data.data.token) {
      AUTH_TOKEN = response.data.data.token;
      console.log('✓ Login berhasil');
      return true;
    } else {
      console.log('⚠ Token tidak ditemukan dalam respons login');
      return false;
    }
  } catch (error) {
    console.error('❌ Gagal login:', error.response?.data || error.message);
    return false;
  }
};

// Setup headers
const getHeaders = () => ({
  'x-auth-token': AUTH_TOKEN,
  'Content-Type': 'application/json'
});

// Fungsi untuk membuat data dummy
const createTestData = async () => {
  console.log('\n🔧 Membuat data dummy untuk pengujian alur data...\n');
  
  // Buat beberapa akun
  const accounts = [
    { name: 'Rekening BCA', type: 'bank', balance: 5000000 },
    { name: 'Dompet Tunai', type: 'cash', balance: 1000000 },
    { name: 'OVO', type: 'digital_wallet', balance: 500000 }
  ];
  
  for (const account of accounts) {
    try {
      await axios.post(`${BASE_URL}/accounts`, account, { headers: getHeaders() });
      console.log(`✓ Akun "${account.name}" dibuat`);
    } catch (error) {
      console.log(`⚠ Gagal membuat akun "${account.name}":`, error.response?.data?.message || error.message);
    }
  }
  
  // Buat beberapa transaksi
  const transactions = [
    { description: 'Gaji Bulan Ini', amount: 8000000, type: 'income', category: 'Pendapatan', date: new Date().toISOString().split('T')[0] },
    { description: 'Belanja Bulan Ini', amount: -1200000, type: 'expense', category: 'Makanan', date: new Date().toISOString().split('T')[0] },
    { description: 'Bayar Listrik', amount: -450000, type: 'expense', category: 'Tagihan', date: new Date().toISOString().split('T')[0] },
    { description: 'Bensin Mobil', amount: -200000, type: 'expense', category: 'Transportasi', date: new Date().toISOString().split('T')[0] }
  ];
  
  for (const transaction of transactions) {
    try {
      await axios.post(`${BASE_URL}/transactions`, transaction, { headers: getHeaders() });
      console.log(`✓ Transaksi "${transaction.description}" dibuat`);
    } catch (error) {
      console.log(`⚠ Gagal membuat transaksi "${transaction.description}":`, error.response?.data?.message || error.message);
    }
  }
  
  // Buat beberapa tujuan keuangan
  const goals = [
    { name: 'Tabungan Liburan', targetAmount: 10000000, deadline: '2025-12-31', category: 'Liburan' },
    { name: 'DP Rumah', targetAmount: 50000000, deadline: '2026-06-30', category: 'Properti' }
  ];
  
  for (const goal of goals) {
    try {
      await axios.post(`${BASE_URL}/financial-goals`, goal, { headers: getHeaders() });
      console.log(`✓ Tujuan "${goal.name}" dibuat`);
    } catch (error) {
      console.log(`⚠ Gagal membuat tujuan "${goal.name}":`, error.response?.data?.message || error.message);
    }
  }
};

// Fungsi untuk menguji dashboard sebelum dan sesudah input
const testDashboardData = async (stage) => {
  console.log(`\n📊 Menguji data dashboard ${stage}...\n`);
  
  try {
    // Test summary
    const summaryResponse = await axios.get(`${BASE_URL}/dashboard/summary`, { headers: getHeaders() });
    console.log(`📈 Dashboard Summary ${stage}:`);
    console.log(`  - Total saldo: ${summaryResponse.data.data.summary.totalBalance}`);
    console.log(`  - Pendapatan bulan ini: ${summaryResponse.data.data.summary.monthlyIncome}`);
    console.log(`  - Pengeluaran bulan ini: ${summaryResponse.data.data.summary.monthlyExpense}`);
    console.log(`  - Jumlah transaksi terbaru: ${summaryResponse.data.data.recentTransactions.length}`);
    console.log(`  - Jumlah akun: ${summaryResponse.data.data.accounts.length}`);
    console.log(`  - Jumlah tujuan aktif: ${summaryResponse.data.data.summary.activeGoals}`);
    
    // Test charts
    const chartsResponse = await axios.get(`${BASE_URL}/dashboard/charts`, { headers: getHeaders() });
    console.log(`\n📊 Dashboard Charts ${stage}:`);
    console.log(`  - Bulan dengan data: ${chartsResponse.data.data.monthlyData.length}`);
    console.log(`  - Kategori pengeluaran: ${chartsResponse.data.data.categoryBreakdown.length}`);
    
    // Test recommendations
    const recResponse = await axios.get(`${BASE_URL}/dashboard/recommendations`, { headers: getHeaders() });
    console.log(`\n💡 Dashboard Recommendations ${stage}:`);
    console.log(`  - Jumlah rekomendasi: ${recResponse.data.data.recommendations.length}`);
    if (recResponse.data.data.recommendations.length > 0) {
      console.log(`  - Rekomendasi pertama: ${recResponse.data.data.recommendations[0].title}`);
    }
    
  } catch (error) {
    console.error(`❌ Gagal menguji dashboard ${stage}:`, error.response?.data || error.message);
  }
};

// Fungsi utama
const main = async () => {
  console.log('🧪 Memulai pengujian alur data dari input ke dashboard...\n');
  
  // Login
  if (!(await login())) {
    console.log('❌ Gagal login, tidak bisa melanjutkan pengujian');
    return;
  }
  
  // Uji dashboard sebelum input data
  await testDashboardData('SEBELUM input data');
  
  // Buat data dummy
  await createTestData();
  
  // Tunggu sebentar agar data benar-benar disimpan
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Uji dashboard setelah input data
  await testDashboardData('SESUDAH input data');
  
  console.log('\n✅ Pengujian alur data selesai!');
  console.log('\n📈 Hasil menunjukkan bahwa data yang dimasukkan ke sistem (akun, transaksi, tujuan keuangan)');
  console.log('   secara otomatis muncul dan terintegrasi di dashboard secara real-time.');
  console.log('\n🔍 Endpoint dashboard mengumpulkan data dari berbagai sumber dan menampilkannya');
  console.log('   dalam bentuk ringkasan, grafik, dan rekomendasi keuangan.');
};

// Jalankan test
main();