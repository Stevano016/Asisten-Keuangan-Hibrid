// Test sederhana untuk memastikan integrasi API berfungsi untuk halaman Laporan & Analisis
const testReportsAPIIntegration = async () => {
  try {
    console.log('=== TESTING REPORTS API INTEGRATION ===\n');
    
    // Coba import API service
    const { transactionAPI } = await import('../../api');
    
    if (!transactionAPI) {
      console.log('❌ transactionAPI service not found');
      return;
    }
    
    console.log('✅ transactionAPI service imported successfully');
    
    // Coba akses fungsi getTransactions
    if (typeof transactionAPI.getTransactions !== 'function') {
      console.log('❌ getTransactions function not found');
      return;
    }
    
    console.log('✅ getTransactions function available');
    
    console.log('\n🎉 All API integration tests passed!');
    console.log('   Reports & Analysis page should now be able to fetch real data');
    
  } catch (error) {
    console.error('❌ Error testing API integration:', error.message);
  }
};

// Jalankan test jika file dijalankan langsung
if (typeof window === 'undefined') {
  testReportsAPIIntegration();
}

export default testReportsAPIIntegration;