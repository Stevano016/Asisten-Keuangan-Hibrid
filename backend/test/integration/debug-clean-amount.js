// Debug spesifik untuk fungsi cleanAmount
function debugCleanAmount(amountText) {
  console.log(`Proses untuk: "${amountText}"`);
  
  // Hapus simbol Rupiah atau karakter lain dan trim
  let cleaned = amountText.replace(/[Rp\s]/gi, '').trim();
  console.log(`  Setelah hapus simbol: "${cleaned}"`);
  
  // Tangani format juta (jt)
  if (cleaned.includes('jt')) {
    console.log('  -> Format juta (jt) terdeteksi');
    let numberPart = cleaned.replace(/jt/g, '');
    numberPart = numberPart.replace(/[^\d.,]/g, '');
    numberPart = numberPart.replace(/,/g, '.');
    console.log(`  -> numberPart: "${numberPart}"`);
    
    if (numberPart.includes('.')) {
      const parts = numberPart.split('.');
      console.log(`  -> parts:`, parts);
      if (parts.length === 2 && !isNaN(parseFloat(parts[0])) && !isNaN(parseFloat(parts[1]))) {
        const floatVal = parseFloat(numberPart);
        console.log(`  -> floatVal: ${floatVal}, hasil: ${floatVal * 1000000}`);
        return floatVal * 1000000;
      } else if (parts.length === 2 && isNaN(parseFloat(parts[1]))) {
        const firstNum = parseInt(parts[0]);
        let secondNum = parseFloat('0.' + parts[1]);
        if (isNaN(secondNum)) secondNum = 0;
        const total = firstNum + secondNum;
        console.log(`  -> firstNum: ${firstNum}, secondNum: ${secondNum}, total: ${total}, hasil: ${total * 1000000}`);
        return total * 1000000;
      } else {
        const floatVal = parseFloat(numberPart);
        console.log(`  -> floatVal: ${floatVal}, hasil: ${floatVal * 1000000}`);
        return floatVal * 1000000;
      }
    } else {
      const floatVal = parseFloat(numberPart);
      console.log(`  -> floatVal: ${floatVal}, hasil: ${floatVal * 1000000}`);
      return floatVal * 1000000;
    }
  }
  
  // Tangani format ribu (rb)
  else if (cleaned.includes('rb')) {
    console.log('  -> Format ribu (rb) terdeteksi');
    let numberPart = cleaned.replace(/rb/g, '');
    console.log(`  -> numberPart sebelum clean: "${numberPart}"`);
    // Hapus karakter non-numerik kecuali titik dan koma
    numberPart = numberPart.replace(/[^\d.,]/g, '');
    console.log(`  -> numberPart setelah hapus non-digit: "${numberPart}"`);
    // Ganti koma dengan titik untuk desimal
    numberPart = numberPart.replace(/,/g, '.');
    console.log(`  -> numberPart setelah replace koma: "${numberPart}"`);
    
    // Untuk format seperti '25rb' atau '2.5rb'
    if (numberPart.includes('.')) {
      console.log('  -> Format desimal terdeteksi');
      const parts = numberPart.split('.');
      console.log(`  -> parts:`, parts);
      if (parts.length === 2 && !isNaN(parseFloat(parts[0])) && !isNaN(parseFloat(parts[1]))) {
        // Format seperti '2.5rb' -> 2.5 ribu
        const floatVal = parseFloat(numberPart);
        console.log(`  -> floatVal: ${floatVal}, hasil: ${floatVal * 1000}`);
        return floatVal * 1000;
      } else if (parts.length === 2 && isNaN(parseFloat(parts[1]))) {
        // Format seperti '2rb5' -> 2.5 ribu (tidak umum tapi antisipasi)
        const firstNum = parseInt(parts[0]);
        let secondNum = parseFloat('0.' + parts[1]);
        if (isNaN(secondNum)) secondNum = 0;
        const total = firstNum + secondNum;
        console.log(`  -> firstNum: ${firstNum}, secondNum: ${secondNum}, total: ${total}, hasil: ${total * 1000}`);
        return total * 1000;
      } else {
        const floatVal = parseFloat(numberPart);
        console.log(`  -> floatVal: ${floatVal}, hasil: ${floatVal * 1000}`);
        return floatVal * 1000;
      }
    } else {
      console.log('  -> Format non-desimal terdeteksi');
      // Format seperti '25rb' -> 25 ribu = 25000
      const floatVal = parseFloat(numberPart);
      console.log(`  -> floatVal: ${floatVal}, hasil: ${floatVal * 1000}`);
      return floatVal * 1000;
    }
  }
  
  // Tangani format k (ribu) dan M (juta)
  else if (cleaned.includes('k') || cleaned.includes('K')) {
    console.log('  -> Format k/K terdeteksi');
    let numberPart = cleaned.replace(/[kK]/g, '');
    numberPart = numberPart.replace(/[^\d.,]/g, '');
    numberPart = numberPart.replace(/,/g, '.');
    if (numberPart.includes('.')) {
      const parts = numberPart.split('.');
      if (parts.length === 2 && !isNaN(parseFloat(parts[0])) && !isNaN(parseFloat(parts[1]))) {
        const floatVal = parseFloat(numberPart);
        return floatVal * 1000;
      } else if (parts.length === 2 && isNaN(parseFloat(parts[1]))) {
        const firstNum = parseInt(parts[0]);
        let secondNum = parseFloat('0.' + parts[1]);
        if (isNaN(secondNum)) secondNum = 0;
        const total = firstNum + secondNum;
        return total * 1000;
      } else {
        const floatVal = parseFloat(numberPart);
        return floatVal * 1000;
      }
    } else {
      const floatVal = parseFloat(numberPart);
      return floatVal * 1000;
    }
  } else if (cleaned.includes('m') || cleaned.includes('M')) {
    console.log('  -> Format m/M terdeteksi');
    let numberPart = cleaned.replace(/[mM]/g, '');
    numberPart = numberPart.replace(/[^\d.,]/g, '');
    numberPart = numberPart.replace(/,/g, '.');
    if (numberPart.includes('.')) {
      const parts = numberPart.split('.');
      if (parts.length === 2 && !isNaN(parseFloat(parts[0])) && !isNaN(parseFloat(parts[1]))) {
        const floatVal = parseFloat(numberPart);
        return floatVal * 1000000;
      } else if (parts.length === 2 && isNaN(parseFloat(parts[1]))) {
        const firstNum = parseInt(parts[0]);
        let secondNum = parseFloat('0.' + parts[1]);
        if (isNaN(secondNum)) secondNum = 0;
        const total = firstNum + secondNum;
        return total * 1000000;
      } else {
        const floatVal = parseFloat(numberPart);
        return floatVal * 1000000;
      }
    } else {
      const floatVal = parseFloat(numberPart);
      return floatVal * 1000000;
    }
  }
  
  // Ganti koma dengan titik untuk desimal
  cleaned = cleaned.replace(/,/g, '.');
  
  // Hapus titik ribuan (selain titik desimal terakhir)
  const parts = cleaned.split('.');
  if (parts.length > 2) {
    // Jika lebih dari satu titik, asumsikan semua titik kecuali terakhir adalah ribuan
    const lastPart = parts.pop(); // Ambil bagian terakhir (desimal)
    cleaned = parts.join('') + '.' + lastPart; // Gabungkan sisanya dan tambahkan desimal
  }
  
  const result = parseFloat(cleaned);
  console.log(`  -> Tidak ada format khusus, hasil akhir: ${result}`);
  return result;
}

const testCases = [
  '25rb',
  '450rb', 
  '8jt',
  '2.5jt'
];

console.log('🔍 Debug fungsi cleanAmount:\n');

testCases.forEach((testCase, index) => {
  console.log(`${index + 1}. Testing: "${testCase}"`);
  const result = debugCleanAmount(testCase);
  console.log(`   Hasil akhir: ${result}\n`);
});