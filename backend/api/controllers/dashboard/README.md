# Dashboard Dinamis

Dashboard dinamis menyediakan ringkasan komprehensif tentang kondisi keuangan pengguna. Ini adalah pusat utama yang menggabungkan data dari berbagai sumber dalam aplikasi Asisten Keuangan Hibrid.

## Fungsi Utama Dashboard

1. **Ringkasan Keuangan**
   - Saldo total akun
   - Pendapatan dan pengeluaran bulan ini
   - Perbedaan pendapatan-pengeluaran

2. **Tujuan Keuangan**
   - Jumlah total tujuan
   - Tujuan aktif dan selesai
   - Progres pencapaian tujuan secara keseluruhan

3. **Aktivitas Terbaru**
   - Transaksi terbaru
   - Tujuan keuangan dengan tenggat waktu dekat

4. **Analisis Data**
   - Tren pendapatan/pengeluaran bulanan (6 bulan terakhir)
   - Pembagian kategori pengeluaran

## Endpoint API

### 1. Ringkasan Dashboard
Endpoint: `GET /api/dashboard/summary`
Mengembalikan data ringkasan lengkap untuk tampilan utama dashboard.

### 2. Data Grafik
Endpoint: `GET /api/dashboard/charts`
Mengembalikan data untuk grafik tren dan kategori.

## Integrasi dengan Fitur Lain

Dashboard terintegrasi dengan semua fitur utama aplikasi:

- **Akun**: Menjumlahkan saldo dari semua akun pengguna
- **Transaksi**: Menganalisis pendapatan dan pengeluaran bulanan
- **Tujuan Keuangan**: Menampilkan progres dan tujuan mendekati tenggat
- **Laporan**: Menyediakan data untuk visualisasi grafik

## Contoh Penggunaan di Frontend

```javascript
// Mendapatkan data dashboard
const fetchDashboardData = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch('/api/dashboard/summary', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
  }
};

// Menggunakan data di komponen dashboard
const DashboardComponent = () => {
  const [dashboardData, setDashboardData] = useState(null);
  
  useEffect(() => {
    fetchDashboardData().then(setDashboardData);
  }, []);
  
  if (!dashboardData) return <div>Loading...</div>;
  
  return (
    <div>
      <h2>Saldo Total: Rp {dashboardData.summary.totalBalance}</h2>
      <h3>Pendapatan Bulan Ini: Rp {dashboardData.summary.monthlyIncome}</h3>
      <h3>Pengeluaran Bulan Ini: Rp {dashboardData.summary.monthlyExpense}</h3>
      {/* Tampilkan komponen-komponen lain sesuai kebutuhan */}
    </div>
  );
};
```

## Manfaat Dashboard Dinamis

1. **Pemantauan Real-time**: Pengguna dapat melihat kondisi keuangan terkini secara instan
2. **Pengambilan Keputusan**: Data terkonsolidasi membantu pengambilan keputusan keuangan
3. **Pemantauan Progres**: Visualisasi membantu pengguna memantau progres tujuan keuangan
4. **Analisis Tren**: Grafik bulanan memudahkan identifikasi pola keuangan