// Script untuk menambahkan data dummy untuk mengisi dashboard
const axios = require('axios');

// Konfigurasi
const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const TEST_EMAIL = 'test.dashboard@example.com';
const TEST_PASSWORD = 'password123';

async function addDummyData() {
  console.log('🔐 Login untuk mendapatkan token...');
  
  try {
    // Login untuk mendapatkan token
    const loginResponse = await axios.post(`${BASE_URL}/users/login`, {
      email: TEST_EMAIL,
      password: TEST_PASSWORD
    });
    
    const token = loginResponse.data.data.token;
    console.log('✅ Login berhasil');
    
    // Setup headers dengan token
    const headers = {
      'x-auth-token': token,
      'Content-Type': 'application/json'
    };

    console.log('\\n💰 Menambahkan data akun...');
    
    // Tambahkan beberapa akun
    const accounts = [
      { name: 'Rekening BCA', type: 'bank', balance: 10000000 },
      { name: 'Dompet Tunai', type: 'cash', balance: 2000000 },
      { name: 'OVO', type: 'digital_wallet', balance: 5000000 }
    ];
    
    for (const account of accounts) {
      try {
        await axios.post(`${BASE_URL}/accounts`, account, { headers });
        console.log(`✅ Akun \"${account.name}\" ditambahkan`);
      } catch (error) {
        // Mungkin akun sudah ada, lanjutkan
        console.log(`⚠ Akun \"${account.name}\" mungkin sudah ada`);
      }
    }

    console.log('\\n📝 Menambahkan data transaksi...');

    // Tambahkan beberapa transaksi (pemasukan dan pengeluaran)
    const transactions = [
      { description: 'Gaji Bulan Ini', amount: 15000000, type: 'income', category: 'Pendapatan', date: new Date().toISOString().split('T')[0], account: 'Rekening BCA' },
      { description: 'Belanja Bulan Ini', amount: 1200000, type: 'expense', category: 'Makanan', date: new Date().toISOString().split('T')[0], account: 'OVO' },
      { description: 'Bayar Listrik', amount: 450000, type: 'expense', category: 'Tagihan', date: new Date().toISOString().split('T')[0], account: 'Rekening BCA' },
      { description: 'Bensin Mobil', amount: 200000, type: 'expense', category: 'Transportasi', date: new Date().toISOString().split('T')[0], account: 'Dompet Tunai' },
      { description: 'Bonus Kinerja', amount: 5000000, type: 'income', category: 'Bonus', date: new Date().toISOString().split('T')[0], account: 'Rekening BCA' },
      { description: 'Restoran', amount: 300000, type: 'expense', category: 'Makanan', date: new Date().toISOString().split('T')[0], account: 'OVO' }
    ];
    
    for (const transaction of transactions) {
      try {
        await axios.post(`${BASE_URL}/transactions`, transaction, { headers });
        console.log(`✅ Transaksi \"${transaction.description}\" ditambahkan`);
      } catch (error) {
        console.log(`⚠ Gagal menambahkan transaksi \"${transaction.description}\":`, error.response?.data?.message || error.message);
      }
    }

    console.log('\\n🎯 Menambahkan data tujuan keuangan...');

    // Tambahkan beberapa tujuan keuangan
    const goals = [
      { name: 'Tabungan Liburan', targetAmount: 10000000, deadline: '2025-12-31', category: 'Liburan' },
      { name: 'DP Rumah', targetAmount: 50000000, deadline: '2026-06-30', category: 'Properti' },
      { name: 'Dana Pendidikan', targetAmount: 25000000, deadline: '2027-01-15', category: 'Pendidikan' }
    ];
    
    for (const goal of goals) {
      try {
        await axios.post(`${BASE_URL}/financial-goals`, goal, { headers });
        console.log(`✅ Tujuan \"${goal.name}\" ditambahkan`);
      } catch (error) {
        console.log(`⚠ Gagal menambahkan tujuan \"${goal.name}\":`, error.response?.data?.message || error.message);
      }
    }

    console.log('\\n✅ Data dummy berhasil ditambahkan!');
    console.log('\\n📊 Sekarang coba buka halaman dashboard untuk melihat data.');
    console.log('   Jika masih kosong, mungkin perlu refresh halaman atau cek koneksi API.');
    
  } catch (error) {
    console.error('❌ Gagal menambahkan data dummy:', error.response?.data?.message || error.message);
  }
}

// Jalankan fungsi
addDummyData();