// Test script khusus untuk menguji parsing jumlah uang
const { parseNaturalMessage } = require('./utils/whatsappNLP');

console.log('🧪 Testing fungsi parsing jumlah uang untuk WhatsApp Bot...\n');

// Kumpulan pesan uji khusus untuk jumlah uang
const testMessages = [
  "Makan siang nasi padang 25rb pakai gopay",
  "Bensin 50000",
  "Bayar listrik 450rb dari rekening bca",
  "Gaji bulan ini 8jt",
  "Beli buku 120rb",
  "Makan malam di resto 95rb pakai ovo",
  "Bonus proyek 2.5jt",
  "Beli pulsa 50rb pakai dana",
  "Sewa rumah 2jt5 per bulan",
  "Jajan 35rb"
];

console.log('📝 Contoh pesan yang akan diproses:\n');

testMessages.forEach((message, index) => {
  console.log(`${index + 1}. "${message}"`);
  const result = parseNaturalMessage(message);
  
  if (result) {
    console.log(`   → Deskripsi: ${result.description}`);
    console.log(`   → Jumlah asli: ${result.amount}`); // Menampilkan jumlah asli
    console.log(`   → Jumlah format ID: Rp ${result.amount.toLocaleString('id-ID')}`);
    console.log(`   → Kategori: ${result.category}`);
    console.log(`   → Tipe: ${result.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}`);
    console.log(`   → Akun: ${result.account}`);
    console.log('');
  } else {
    console.log('   → Gagal diproses\n');
  }
});

// Test tambahan untuk fungsi cleanAmount
console.log('🔧 Testing fungsi cleanAmount secara spesifik:\n');

const whatsappNLP = require('./utils/whatsappNLP');
const { cleanAmount } = whatsappNLP;

const amountTests = [
  '25rb', '50000', '450rb', '8jt', '120rb', '95rb', '2.5jt', '50rb', '2jt5', '35rb'
];

amountTests.forEach((amount, index) => {
  const result = cleanAmount(amount);
  console.log(`${index + 1}. "${amount}" → ${result}`);
});