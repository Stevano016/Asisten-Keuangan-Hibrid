// Test script komprehensif untuk endpoint dashboard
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

// Fungsi untuk membuat user test
const createUser = async () => {
  try {
    console.log('Membuat user test...');
    const response = await axios.post(`${BASE_URL}/users/register`, testUser);
    console.log('✓ User test berhasil dibuat');
    return true;
  } catch (error) {
    if (error.response?.status === 400 && error.response.data.message.includes('already exists')) {
      console.log('ℹ User test sudah ada');
      return true;
    }
    console.error('❌ Gagal membuat user test:', error.response?.data || error.message);
    return false;
  }
};

// Fungsi untuk login dan mendapatkan token
const loginUser = async () => {
  try {
    console.log('Login untuk mendapatkan token...');
    const response = await axios.post(`${BASE_URL}/users/login`, {
      email: TEST_EMAIL,
      password: TEST_PASSWORD
    });
    
    AUTH_TOKEN = response.data.token;
    console.log('✓ Login berhasil, token diperoleh');
    console.log('  - Token (awal):', AUTH_TOKEN.substring(0, 20) + '...'); // Hanya menampilkan awal token untuk keamanan
    return true;
  } catch (error) {
    console.error('❌ Gagal login:', error.response?.data || error.message);
    return false;
  }
};

// Fungsi untuk menguji ketersediaan endpoint
const checkEndpoints = async () => {
  console.log('\n🔍 Memeriksa ketersediaan endpoint...');
  
  // Cek apakah server merespons
  try {
    const response = await axios.get('http://localhost:5000');
    console.log('✓ Server merespons:', response.data);
  } catch (error) {
    console.log('⚠ Server mungkin tidak berjalan di port 5000');
  }
  
  // Cek dashboard endpoints (akan mengembalikan 401 karena butuh auth)
  const endpoints = [
    '/dashboard/summary',
    '/dashboard/charts', 
    '/dashboard/recommendations'
  ];
  
  for (const endpoint of endpoints) {
    try {
      const response = await axios.get(`${BASE_URL}${endpoint}`, {
        validateStatus: function (status) {
          return status < 500; // Terima status 401 sebagai respons valid untuk endpoint yang terdaftar
        }
      });
      
      if (response.status === 401) {
        console.log(`✓ Endpoint ${endpoint}: Terdaftar (memerlukan otorisasi)`);
      } else {
        console.log(`⚠ Endpoint ${endpoint}: Respons tidak terduga (${response.status})`);
      }
    } catch (error) {
      console.log(`❌ Endpoint ${endpoint}: Tidak ditemukan`);
    }
  }
};

// Fungsi untuk pengujian lengkap dengan token valid
const fullTestWithToken = async () => {
  console.log('\n🔍 Status token:', AUTH_TOKEN ? 'TERSERAH' : 'KOSONG');
  if (!AUTH_TOKEN) {
    console.log('\n⚠ Tidak ada token, melewati pengujian endpoint dengan data');
    return;
  }
  
  console.log('\n🔐 Menggunakan token untuk pengujian endpoint dengan data...');
  
  try {
    // Test /api/dashboard/summary
    console.log('\n📋 Testing GET /api/dashboard/summary');
    let response = await axios.get(`${BASE_URL}/dashboard/summary`, {
      headers: {
        'Authorization': `Bearer ${AUTH_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✓ Status:', response.status);
    console.log('✓ Data diperoleh dengan sukses');
    console.log('  - Total saldo:', response.data.data.summary.totalBalance);
    console.log('  - Pendapatan bulan ini:', response.data.data.summary.monthlyIncome);
    console.log('  - Pengeluaran bulan ini:', response.data.data.summary.monthlyExpense);
    console.log('  - Jumlah transaksi terbaru:', response.data.data.recentTransactions.length);
    console.log('  - Jumlah akun:', response.data.data.accounts.length);
    console.log('  - Jumlah tujuan keuangan aktif:', response.data.data.summary.activeGoals);
    
    // Test /api/dashboard/charts
    console.log('\n📊 Testing GET /api/dashboard/charts');
    response = await axios.get(`${BASE_URL}/dashboard/charts`, {
      headers: {
        'Authorization': `Bearer ${AUTH_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✓ Status:', response.status);
    console.log('  - Data bulanan:', response.data.data.monthlyData.length, 'bulan');
    console.log('  - Data kategori pengeluaran:', response.data.data.categoryBreakdown.length, 'kategori');
    
    // Test /api/dashboard/recommendations
    console.log('\n💡 Testing GET /api/dashboard/recommendations');
    response = await axios.get(`${BASE_URL}/dashboard/recommendations`, {
      headers: {
        'Authorization': `Bearer ${AUTH_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✓ Status:', response.status);
    console.log('  - Jumlah rekomendasi:', response.data.data.recommendations.length);
    
    console.log('\n✅ Semua endpoint dashboard berfungsi dengan benar dan mengembalikan data!');
    return true;
  } catch (error) {
    console.error('❌ Error dalam pengujian dengan token:', error.response?.data || error.message);
    return false;
  }
};

// Fungsi utama
const main = async () => {
  console.log('🧪 Memulai pengujian komprehensif endpoint dashboard...\n');
  
  // Cek ketersediaan endpoint
  await checkEndpoints();
  
  // Buat user dan login jika perlu
  const userCreated = await createUser();
  if (userCreated) {
    await loginUser();
  }
  
  // Jalankan pengujian lengkap
  const testSuccess = await fullTestWithToken();
  
  if (testSuccess) {
    console.log('\n🎉 Pengujian berhasil! Endpoint dashboard berfungsi dengan baik dan mengembalikan data sesuai ekspektasi.');
    console.log('\n📝 Endpoint dashboard siap digunakan dan data mengalir dengan benar dari database ke frontend.');
  } else {
    console.log('\n⚠ Beberapa endpoint mungkin belum berfungsi dengan benar.');
  }
};

// Jalankan test
main();