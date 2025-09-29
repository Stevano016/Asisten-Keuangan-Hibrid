// Test endpoint WhatsApp
const request = require('supertest');
const app = require('./server'); // Ambil app dari server

// Karena server mungkin sedang berjalan, kita akan tes fungsi-fungsi langsung
console.log('🧪 Testing fungsi-fungsi WhatsApp Bot...\n');

// 1. Testing fungsi parseNaturalMessage
const { parseNaturalMessage } = require('./utils/whatsappNLP');

console.log('1. Testing fungsi parseNaturalMessage:');
const testMessages = [
  'Makan siang nasi padang 25rb pakai gopay',
  'Bensin 50000',
  'Bayar listrik 450rb dari rekening bca',
  'Gaji bulan ini 8jt',
  'Bonus proyek 2.5jt',
  'Beli pulsa 50rb pakai dana'
];

testMessages.forEach((msg, i) => {
  const result = parseNaturalMessage(msg);
  console.log(`   ${i+1}. "${msg}" →`, result);
});

// 2. Testing controller functions dengan simulasi req/res
console.log('\n2. Testing fungsi-fungsi controller:');
const { processWhatsAppMessage } = require('./api/controllers/WhatsAppController');

// Simulasi req dan res
const mockReq = {
  body: { message: 'Makan siang 25rb pakai gopay' },
  userId: 1
};

const mockRes = {
  status: function(code) {
    console.log(`   Status: ${code}`);
    return this;
  },
  json: function(data) {
    console.log('   Response:', data);
  }
};

console.log('   Testing processWhatsAppMessage dengan pesan: "Makan siang 25rb pakai gopay"');
try {
  processWhatsAppMessage(mockReq, mockRes);
} catch (error) {
  console.log(`   Error: ${error.message}`);
}

console.log('\n✅ Semua test selesai!');