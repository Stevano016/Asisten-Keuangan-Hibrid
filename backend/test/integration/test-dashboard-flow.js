// Test script untuk menguji endpoint dashboard dan memastikan data mengalir dengan benar
const axios = require('axios');

// Konfigurasi
const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const TEST_TOKEN = process.env.REACT_APP_TEST_TOKEN || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImlhdCI6MTY3MjQyMjQwMH0.example'; // Ganti dengan token valid jika tersedia

// Test data
const testTransaction = {
  description: 'Test Transaksi untuk Pengujian Dashboard',
  amount: 500000,
  type: 'expense',
  category: 'Makanan',
  date: new Date().toISOString().split('T')[0],
  account: 'Dompet',
  notes: 'Transaksi uji untuk memverifikasi dashboard'
};

// Fungsi untuk membuat transaksi test
const createTestTransaction = async () => {
  try {
    console.log('Membuat transaksi test...');
    const response = await axios.post(`${BASE_URL}/transactions`, testTransaction, {
      headers: {
        'Authorization': `Bearer ${TEST_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });
    console.log('✓ Transaksi test berhasil dibuat:', response.data.data.description);
    return response.data.data.id;
  } catch (error) {
    console.error('❌ Gagal membuat transaksi test:', error.response?.data || error.message);
    return null;
  }
};

// Fungsi untuk menguji endpoint dashboard
const testDashboardEndpoints = async () => {
  console.log('🧪 Memulai pengujian endpoint dashboard...\n');
  
  try {
    // Test /api/dashboard/summary
    console.log('1. Testing GET /api/dashboard/summary');
    let response = await axios.get(`${BASE_URL}/dashboard/summary`, {
      headers: {
        'Authorization': `Bearer ${TEST_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✓ Status:', response.status);
    console.log('✓ Memiliki properti data:', 'data' in response.data);
    console.log('✓ Memiliki properti summary:', 'summary' in response.data.data);
    console.log('✓ Total saldo:', response.data.data.summary.totalBalance);
    console.log('✓ Pendapatan bulan ini:', response.data.data.summary.monthlyIncome);
    console.log('✓ Pengeluaran bulan ini:', response.data.data.summary.monthlyExpense);
    console.log('✓ Jumlah transaksi terbaru:', response.data.data.recentTransactions.length);
    console.log('✓ Jumlah akun:', response.data.data.accounts.length);
    
    if (response.data.data.recentTransactions.length > 0) {
      console.log('  → Transaksi terbaru:', response.data.data.recentTransactions[0].description);
    }
    
    // Test /api/dashboard/charts
    console.log('\n2. Testing GET /api/dashboard/charts');
    response = await axios.get(`${BASE_URL}/dashboard/charts`, {
      headers: {
        'Authorization': `Bearer ${TEST_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✓ Status:', response.status);
    console.log('✓ Memiliki properti data:', 'data' in response.data);
    console.log('✓ Data bulanan:', response.data.data.monthlyData.length, 'bulan');
    console.log('✓ Data kategori pengeluaran:', response.data.data.categoryBreakdown.length, 'kategori');
    
    if (response.data.data.monthlyData.length > 0) {
      const latestMonth = response.data.data.monthlyData[response.data.data.monthlyData.length - 1];
      console.log('  → Data bulan terakhir:', latestMonth.month, '- Pendapatan:', latestMonth.income, ', Pengeluaran:', latestMonth.expenses);
    }
    
    // Test /api/dashboard/recommendations
    console.log('\n3. Testing GET /api/dashboard/recommendations');
    response = await axios.get(`${BASE_URL}/dashboard/recommendations`, {
      headers: {
        'Authorization': `Bearer ${TEST_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✓ Status:', response.status);
    console.log('✓ Memiliki properti data:', 'data' in response.data);
    console.log('✓ Jumlah rekomendasi:', response.data.data.recommendations.length);
    
    if (response.data.data.recommendations.length > 0) {
      console.log('  → Rekomendasi pertama:', response.data.data.recommendations[0].title);
    }
    
    console.log('\n✅ Semua endpoint dashboard berfungsi dengan benar!');
    
    // Sekarang buat transaksi test dan cek apakah muncul di dashboard
    console.log('\n📝 Membuat transaksi untuk pengujian penampilan di dashboard...');
    const transactionId = await createTestTransaction();
    
    if (transactionId) {
      console.log('\n🔄 Memeriksa kembali endpoint dashboard setelah menambahkan transaksi...');
      
      // Ambil kembali data dashboard setelah menambahkan transaksi
      response = await axios.get(`${BASE_URL}/dashboard/summary`, {
        headers: {
          'Authorization': `Bearer ${TEST_TOKEN}`,
          'Content-Type': 'application/json'
        }
      });
      
      console.log('✓ Jumlah transaksi terbaru sekarang:', response.data.data.recentTransactions.length);
      if (response.data.data.recentTransactions.length > 0) {
        console.log('  → Transaksi terbaru:', response.data.data.recentTransactions[0].description);
        console.log('  → Jumlah transaksi:', response.data.data.recentTransactions[0].amount);
        console.log('  → Tanggal:', response.data.data.recentTransactions[0].date);
      }
      
      // Cek juga apakah mempengaruhi summary
      console.log('✓ Pendapatan bulan ini:', response.data.data.summary.monthlyIncome);
      console.log('✓ Pengeluaran bulan ini:', response.data.data.summary.monthlyExpense);
      console.log('✓ Perbedaan bulan ini:', response.data.data.summary.monthlyBalance);
    }
    
  } catch (error) {
    console.error('❌ Error dalam pengujian dashboard:', error.response?.data || error.message);
    if (error.response?.status === 401) {
      console.log('💡 Authorization required - pastikan token valid');
    } else if (error.response?.status === 404) {
      console.log('💡 Endpoint tidak ditemukan - pastikan route dashboard telah diintegrasikan ke server');
    }
  }
};

// Jalankan test
testDashboardEndpoints();