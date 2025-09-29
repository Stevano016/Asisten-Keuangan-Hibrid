// Test sederhana untuk memastikan halaman Laporan & Analisis berfungsi
import React from 'react';
import ReactDOM from 'react-dom/client';
import ReportsAndAnalysis from './ReportsAndAnalysis';

// Test render component
const testRender = () => {
  try {
    // Buat container untuk test
    const container = document.createElement('div');
    document.body.appendChild(container);
    
    // Render komponen
    const root = ReactDOM.createRoot(container);
    root.render(<ReportsAndAnalysis />);
    
    // Periksa apakah komponen dirender dengan benar
    setTimeout(() => {
      const heading = container.querySelector('h1');
      if (heading && heading.textContent.includes('Laporan & Analisis')) {
        console.log('✅ Komponen ReportsAndAnalysis dirender dengan benar');
      } else {
        console.log('⚠️ Komponen mungkin tidak dirender dengan benar');
      }
      
      // Bersihkan
      document.body.removeChild(container);
    }, 1000);
    
  } catch (error) {
    console.error('❌ Error saat test render:', error);
  }
};

// Jalankan test
testRender();

export default testRender;