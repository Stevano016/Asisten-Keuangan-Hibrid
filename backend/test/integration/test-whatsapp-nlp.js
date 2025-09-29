// Test script untuk menguji fungsi NLP WhatsApp
const { parseNaturalMessage } = require('./utils/whatsappNLP');

console.log('🧪 Testing fungsi NLP untuk WhatsApp Bot...\n');

// Kumpulan pesan uji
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
    console.log(`   → Jumlah: Rp ${result.amount.toLocaleString('id-ID')}`);
    console.log(`   → Kategori: ${result.category}`);
    console.log(`   → Tipe: ${result.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}`);
    console.log(`   → Akun: ${result.account}`);
    console.log('');
  } else {
    console.log('   → Gagal diproses\n');
  }
});

console.log('✅ Testing selesai!');