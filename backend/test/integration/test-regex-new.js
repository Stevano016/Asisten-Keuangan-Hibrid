// Test script untuk memeriksa regex ekstraksi jumlah yang telah diperbaiki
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

console.log('🔬 Testing regex baru untuk ekstraksi jumlah uang:\n');

testMessages.forEach((message, index) => {
  const normalizedMessage = message.toLowerCase().trim();
  
  // Ekstrak jumlah uang - regex yang baru
  const amountRegex = /(Rp\s*)?(\d+(?:[.,]\d+)*(?:[.,]\d+)?|\d+)(\s*)(jt|rb|[kKmM]|ribu)?/gi;
  const amountMatches = normalizedMessage.match(amountRegex);
  
  console.log(`${index + 1}. "${message}"`);
  console.log(`   → Normalized: "${normalizedMessage}"`);
  console.log(`   → Matches:`, amountMatches);
  console.log('');
});