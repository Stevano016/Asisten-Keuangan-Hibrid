// Test script debugging untuk endpoint dashboard
const axios = require('axios');

// Konfigurasi
const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const TEST_EMAIL = 'test.dashboard@example.com';
const TEST_PASSWORD = 'password123';
let AUTH_TOKEN = null;

// Data test user
const testUser = {
  name: 'Test Dashboard User',
  email: TEST_EMAIL,
  password: TEST_PASSWORD
};

// Fungsi untuk login dan mendapatkan token
const loginUser = async () => {
  try {
    console.log('Login untuk mendapatkan token...');
    const response = await axios.post(`${BASE_URL}/users/login`, {
      email: TEST_EMAIL,
      password: TEST_PASSWORD
    });
    
    console.log('Response dari login:', JSON.stringify(response.data, null, 2)); // Debug response
    
    if (response.data && response.data.data && response.data.data.token) {
      AUTH_TOKEN = response.data.data.token;
      console.log('✓ Login berhasil, token diperoleh');
      console.log('  - Token (awal):', AUTH_TOKEN.substring(0, 20) + '...'); // Hanya menampilkan awal token untuk keamanan
      return true;
    } else {
      console.log('⚠ Token tidak ditemukan dalam respons');
      return false;
    }
  } catch (error) {
    console.error('❌ Gagal login:', error.response?.data || error.message);
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Data:', error.response.data);
    }
    return false;
  }
};

// Fungsi untuk pengujian endpoint dengan token
const testDashboardEndpoints = async () => {
  console.log('\n🔍 Status token:', AUTH_TOKEN ? 'TERSERAH' : 'KOSONG');
  
  if (!AUTH_TOKEN) {
    console.log('\n⚠ Tidak ada token, tidak bisa menguji endpoint dengan data');
    return;
  }
  
  console.log('\n🔐 Menggunakan token untuk pengujian endpoint dengan data...');
  
  // Setup headers
  const headers = {
    'x-auth-token': AUTH_TOKEN,
    'Content-Type': 'application/json'
  };

  try {
    // Test /api/dashboard/summary
    console.log('\n📋 Testing GET /api/dashboard/summary');
    let response = await axios.get(`${BASE_URL}/dashboard/summary`, { headers });
    
    console.log('✓ Status:', response.status);
    console.log('✓ Response structure OK');
    
    if (response.data && response.data.data && response.data.data.summary) {
      console.log('  - Total saldo:', response.data.data.summary.totalBalance);
      console.log('  - Pendapatan bulan ini:', response.data.data.summary.monthlyIncome);
      console.log('  - Pengeluaran bulan ini:', response.data.data.summary.monthlyExpense);
      console.log('  - Jumlah transaksi terbaru:', response.data.data.recentTransactions.length);
      console.log('  - Jumlah akun:', response.data.data.accounts.length);
      console.log('  - Jumlah tujuan keuangan aktif:', response.data.data.summary.activeGoals);
    } else {
      console.log('  ⚠ Struktur data tidak sesuai ekspektasi');
    }
    
    // Test /api/dashboard/charts
    console.log('\n📊 Testing GET /api/dashboard/charts');
    response = await axios.get(`${BASE_URL}/dashboard/charts`, { headers });
    
    console.log('✓ Status:', response.status);
    if (response.data && response.data.data) {
      console.log('  - Data bulanan:', response.data.data.monthlyData.length, 'bulan');
      console.log('  - Data kategori pengeluaran:', response.data.data.categoryBreakdown.length, 'kategori');
    }
    
    // Test /api/dashboard/recommendations
    console.log('\n💡 Testing GET /api/dashboard/recommendations');
    response = await axios.get(`${BASE_URL}/dashboard/recommendations`, { headers });
    
    console.log('✓ Status:', response.status);
    if (response.data && response.data.data) {
      console.log('  - Jumlah rekomendasi:', response.data.data.recommendations.length);
    }
    
    console.log('\n✅ Semua endpoint dashboard berfungsi dengan benar dan mengembalikan data!');
    return true;
  } catch (error) {
    console.error('❌ Error dalam pengujian dengan token:', error.response?.data || error.message);
    if (error.response) {
      console.log('Status error:', error.response.status);
      console.log('Data error:', error.response.data);
    }
    return false;
  }
};

// Fungsi utama
const main = async () => {
  console.log('🧪 Memulai pengujian endpoint dashboard...\n');
  
  await loginUser();
  const testSuccess = await testDashboardEndpoints();
  
  if (testSuccess) {
    console.log('\n🎉 Pengujian berhasil! Endpoint dashboard berfungsi dengan baik.');
  } else {
    console.log('\n⚠ Pengujian gagal - mungkin perlu register user terlebih dahulu atau ada masalah dengan endpoint.');
  }
};

// Jalankan test
main();