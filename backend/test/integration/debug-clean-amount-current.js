// Test dengan logging untuk fungsi cleanAmount
const { cleanAmount } = require('./utils/whatsappNLP');

// Buat versi debug dari cleanAmount untuk melihat proses
function debugCleanAmountWithLogging(amountText) {
  console.log(`Proses untuk: "${amountText}"`);
  
  // Hapus simbol Rupiah atau karakter lain dan trim
  let cleaned = amountText.replace(/[Rp\s]/gi, '').trim();
  console.log(`  Setelah hapus simbol Rp dan spasi: "${cleaned}"`);
  
  // Tangani format juta (jt), ribu (rb), k, m sebelum parsing angka
  if (cleaned.includes('jt')) {
    console.log('  -> Format juta (jt) terdeteksi');
    let numberPart = cleaned.replace(/jt/g, '');
    console.log(`  -> Setelah hapus "jt": "${numberPart}"`);
    // Hapus karakter non-numerik kecuali titik dan koma
    numberPart = numberPart.replace(/[^\d.,]/g, '');
    console.log(`  -> Setelah hapus non-digit: "${numberPart}"`);
    // Ganti koma dengan titik untuk desimal
    numberPart = numberPart.replace(/,/g, '.');
    console.log(`  -> Setelah ganti koma: "${numberPart}"`);
    // Untuk format seperti '2jt5', kita perlu memecah dan menangani tiap bagian
    if (numberPart.includes('.')) {
      // Pisahkan bagian sebelum dan sesudah titik
      const parts = numberPart.split('.');
      console.log(`  -> parts:`, parts);
      if (parts.length === 2 && !isNaN(parseFloat(parts[0])) && !isNaN(parseFloat(parts[1]))) {
        // Format seperti '2.5jt' -> 2.5 juta
        const floatVal = parseFloat(numberPart);
        console.log(`  -> floatVal: ${floatVal}, hasil: ${floatVal * 1000000}`);
        return isNaN(floatVal) ? 0 : floatVal * 1000000;
      } else if (parts.length === 2 && isNaN(parseFloat(parts[1]))) {
        // Format seperti '2jt5' -> 2,5 juta, dengan '5' sebagai bagian desimal
        const firstNum = parseInt(parts[0]);
        let secondNum = parseFloat('0.' + parts[1]);
        if (isNaN(secondNum)) secondNum = 0;
        const total = firstNum + secondNum;
        console.log(`  -> firstNum: ${firstNum}, secondNum: ${secondNum}, total: ${total}, hasil: ${total * 1000000}`);
        return total * 1000000;
      } else {
        const floatVal = parseFloat(numberPart);
        console.log(`  -> floatVal: ${floatVal}, hasil: ${floatVal * 1000000}`);
        return isNaN(floatVal) ? 0 : floatVal * 1000000;
      }
    } else {
      const floatVal = parseFloat(numberPart);
      console.log(`  -> floatVal: ${floatVal}, hasil: ${floatVal * 1000000}`);
      return isNaN(floatVal) ? 0 : floatVal * 1000000;
    }
  }
  
  // Tangani format ribu (rb)
  else if (cleaned.includes('rb')) {
    console.log('  -> Format ribu (rb) terdeteksi');
    let numberPart = cleaned.replace(/rb/g, '');
    console.log(`  -> Setelah hapus "rb": "${numberPart}"`);
    // Hapus karakter non-numerik kecuali titik dan koma
    numberPart = numberPart.replace(/[^\d.,]/g, '');
    console.log(`  -> Setelah hapus non-digit: "${numberPart}"`);
    // Ganti koma dengan titik untuk desimal
    numberPart = numberPart.replace(/,/g, '.');
    console.log(`  -> Setelah ganti koma: "${numberPart}"`);
    // Untuk format seperti '25rb' atau '2.5rb'
    if (numberPart.includes('.')) {
      const parts = numberPart.split('.');
      console.log(`  -> parts:`, parts);
      if (parts.length === 2 && !isNaN(parseFloat(parts[0])) && !isNaN(parseFloat(parts[1]))) {
        // Format seperti '2.5rb' -> 2.5 ribu
        const floatVal = parseFloat(numberPart);
        console.log(`  -> floatVal: ${floatVal}, hasil: ${floatVal * 1000}`);
        return isNaN(floatVal) ? 0 : floatVal * 1000;
      } else if (parts.length === 2 && isNaN(parseFloat(parts[1]))) {
        // Format seperti '2rb5' -> 2.5 ribu
        const firstNum = parseInt(parts[0]);
        let secondNum = parseFloat('0.' + parts[1]);
        if (isNaN(secondNum)) secondNum = 0;
        const total = firstNum + secondNum;
        console.log(`  -> firstNum: ${firstNum}, secondNum: ${secondNum}, total: ${total}, hasil: ${total * 1000}`);
        return total * 1000;
      } else {
        const floatVal = parseFloat(numberPart);
        console.log(`  -> floatVal: ${floatVal}, hasil: ${floatVal * 1000}`);
        return isNaN(floatVal) ? 0 : floatVal * 1000;
      }
    } else {
      // Format seperti '25rb' -> 25 ribu = 25000
      const floatVal = parseFloat(numberPart);
      console.log(`  -> floatVal: ${floatVal}, hasil: ${floatVal * 1000}`);
      return isNaN(floatVal) ? 0 : floatVal * 1000;
    }
  }
  
  // Tangani format k (ribu) dan M (juta)
  else if (cleaned.includes('k') || cleaned.includes('K')) {
    console.log('  -> Format k/K terdeteksi');
    let numberPart = cleaned.replace(/[kK]/g, '');
    console.log(`  -> Setelah hapus "k/K": "${numberPart}"`);
    // Hapus karakter non-numerik kecuali titik dan koma
    numberPart = numberPart.replace(/[^\d.,]/g, '');
    // Ganti koma dengan titik untuk desimal
    numberPart = numberPart.replace(/,/g, '.');
    console.log(`  -> Setelah ganti koma: "${numberPart}"`);
    // Untuk format seperti '2.5k' atau '2k5'
    if (numberPart.includes('.')) {
      const parts = numberPart.split('.');
      console.log(`  -> parts:`, parts);
      if (parts.length === 2 && !isNaN(parseFloat(parts[0])) && !isNaN(parseFloat(parts[1]))) {
        const floatVal = parseFloat(numberPart);
        console.log(`  -> floatVal: ${floatVal}, hasil: ${floatVal * 1000}`);
        return isNaN(floatVal) ? 0 : floatVal * 1000;
      } else if (parts.length === 2 && isNaN(parseFloat(parts[1]))) {
        const firstNum = parseInt(parts[0]);
        let secondNum = parseFloat('0.' + parts[1]);
        if (isNaN(secondNum)) secondNum = 0;
        const total = firstNum + secondNum;
        console.log(`  -> firstNum: ${firstNum}, secondNum: ${secondNum}, total: ${total}, hasil: ${total * 1000}`);
        return total * 1000;
      } else {
        const floatVal = parseFloat(numberPart);
        console.log(`  -> floatVal: ${floatVal}, hasil: ${floatVal * 1000}`);
        return isNaN(floatVal) ? 0 : floatVal * 1000;
      }
    } else {
      const floatVal = parseFloat(numberPart);
      console.log(`  -> floatVal: ${floatVal}, hasil: ${floatVal * 1000}`);
      return isNaN(floatVal) ? 0 : floatVal * 1000;
    }
  } else if (cleaned.includes('m') || cleaned.includes('M')) {
    console.log('  -> Format m/M terdeteksi');
    let numberPart = cleaned.replace(/[mM]/g, '');
    // Hapus karakter non-numerik kecuali titik dan koma
    numberPart = numberPart.replace(/[^\d.,]/g, '');
    // Ganti koma dengan titik untuk desimal
    numberPart = numberPart.replace(/,/g, '.');
    // Untuk format seperti '2.5m' atau '2m5'
    if (numberPart.includes('.')) {
      const parts = numberPart.split('.');
      if (parts.length === 2 && !isNaN(parseFloat(parts[0])) && !isNaN(parseFloat(parts[1]))) {
        const floatVal = parseFloat(numberPart);
        return isNaN(floatVal) ? 0 : floatVal * 1000000;
      } else if (parts.length === 2 && isNaN(parseFloat(parts[1]))) {
        const firstNum = parseInt(parts[0]);
        let secondNum = parseFloat('0.' + parts[1]);
        if (isNaN(secondNum)) secondNum = 0;
        const total = firstNum + secondNum;
        return total * 1000000;
      } else {
        const floatVal = parseFloat(numberPart);
        return isNaN(floatVal) ? 0 : floatVal * 1000000;
      }
    } else {
      const floatVal = parseFloat(numberPart);
      return isNaN(floatVal) ? 0 : floatVal * 1000000;
    }
  }
  
  // Jika tidak ada satuan khusus, lakukan parsing biasa
  // Ganti koma dengan titik untuk desimal
  cleaned = cleaned.replace(/,/g, '.');
  console.log(`  -> Setelah ganti koma (tanpa satuan): "${cleaned}"`);
  
  // Hapus titik ribuan (selain titik desimal terakhir)
  const parts = cleaned.split('.');
  if (parts.length > 2) {
    // Jika lebih dari satu titik, asumsikan semua titik kecuali terakhir adalah ribuan
    const lastPart = parts.pop(); // Ambil bagian terakhir (desimal)
    cleaned = parts.join('') + '.' + lastPart; // Gabungkan sisanya dan tambahkan desimal
    console.log(`  -> Setelah hapus titik ribuan: "${cleaned}"`);
  }
  
  const result = parseFloat(cleaned);
  console.log(`  -> Hasil parseFloat: ${result}`);
  return result;
}

console.log('🔍 Debug fungsi cleanAmount saat ini:\n');

const testCases = [
  '25rb',
  '450rb', 
  '8jt',
  '2.5jt'
];

testCases.forEach((testCase, index) => {
  console.log(`${index + 1}. Testing: "${testCase}"`);
  const result = debugCleanAmountWithLogging(testCase);
  console.log(`   Hasil akhir: ${result}\n`);
});