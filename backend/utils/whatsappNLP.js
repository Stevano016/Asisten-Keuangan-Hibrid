// Sistem NLP sederhana untuk memproses pesan WhatsApp ke format transaksi
const { Op } = require('sequelize');
const Transaction = require('../api/models/Transaction');
const Account = require('../api/models/Account');

// Daftar kategori umum yang dikenali
const CATEGORIES = {
  'makan': 'Makanan',
  'makanan': 'Makanan',
  'minum': 'Makanan',
  'minuman': 'Makanan',
  'restoran': 'Makanan',
  'warung': 'Makanan',
  'cafe': 'Makanan',
  'kantin': 'Makanan',
  'makan siang': 'Makanan',
  'makan malam': 'Makanan',
  'sarapan': 'Makanan',
  'jajan': 'Makanan',
  'bensin': 'Transportasi',
  'bbm': 'Transportasi',
  'transport': 'Transportasi',
  'transportasi': 'Transportasi',
  'ojek': 'Transportasi',
  'gojek': 'Transportasi',
  'grab': 'Transportasi',
  'taxi': 'Transportasi',
  'angkot': 'Transportasi',
  'bus': 'Transportasi',
  'kereta': 'Transportasi',
  'mobil': 'Transportasi',
  'bensin mobil': 'Transportasi',
  'parkir': 'Transportasi',
  'tol': 'Transportasi',
  'tiket': 'Transportasi',
  'tagihan': 'Tagihan',
  'listrik': 'Tagihan',
  'air': 'Tagihan',
  'internet': 'Tagihan',
  'pulsa': 'Tagihan',
  'hp': 'Tagihan',
  'telepon': 'Tagihan',
  'wifi': 'Tagihan',
  'pdam': 'Tagihan',
  'pln': 'Tagihan',
  'cicilan': 'Tagihan',
  'pendidikan': 'Pendidikan',
  'buku': 'Pendidikan',
  'sekolah': 'Pendidikan',
  'kuliah': 'Pendidikan',
  'les': 'Pendidikan',
  'kursus': 'Pendidikan',
  'spp': 'Pendidikan',
  'daftar ulang': 'Pendidikan',
  'biaya kuliah': 'Pendidikan',
  'hiburan': 'Hiburan',
  'bioskop': 'Hiburan',
  'game': 'Hiburan',
  'nonton': 'Hiburan',
  'konser': 'Hiburan',
  'karoke': 'Hiburan',
  'main game': 'Hiburan',
  'wisata': 'Wisata',
  'perjalanan': 'Wisata',
  'travel': 'Wisata',
  'liburan': 'Wisata',
  'hotel': 'Wisata',
  'tiket': 'Wisata',
  'akomodasi': 'Wisata',
  'kesehatan': 'Kesehatan',
  'obat': 'Kesehatan',
  'dokter': 'Kesehatan',
  'rumah sakit': 'Kesehatan',
  'apotek': 'Kesehatan',
  'pemeriksaan': 'Kesehatan',
  'vaksin': 'Kesehatan',
  'laboratorium': 'Kesehatan',
  'kecantikan': 'Perawatan',
  'spa': 'Perawatan',
  'salon': 'Perawatan',
  'masker': 'Perawatan',
  'cream': 'Perawatan',
  'pajak': 'Pajak',
  'pbb': 'Pajak',
  'ppn': 'Pajak',
  'penghasilan': 'Pendapatan',
  'gaji': 'Pendapatan',
  'upah': 'Pendapatan',
  'bonus': 'Bonus',
  'hadiah': 'Hadiah',
  'thr': 'Pendapatan',
  'insentif': 'Bonus',
  'komisi': 'Bonus',
  'uang lembur': 'Pendapatan',
  'penghasilan tambahan': 'Pendapatan',
  'investasi': 'Investasi',
  'saham': 'Investasi',
  'reksadana': 'Investasi',
  'emas': 'Investasi',
  'properti': 'Investasi',
  'aset': 'Investasi',
  'keuntungan': 'Investasi',
  'dividen': 'Investasi',
  'barang': 'Belanja',
  'belanja': 'Belanja',
  'toko': 'Belanja',
  'marketplace': 'Belanja',
  'supermarket': 'Belanja',
  'pasar': 'Belanja',
  'baju': 'Belanja',
  'pakaian': 'Belanja',
  'elektronik': 'Belanja',
  'rumah': 'Belanja',
  'perabot': 'Belanja',
  'alat': 'Belanja',
  'kebutuhan': 'Belanja',
  'lainnya': 'Lainnya',
  'misc': 'Lainnya',
  'lain': 'Lainnya',
  'serba serbi': 'Lainnya',
  'pribadi': 'Lainnya',
  'gaji': 'Pendapatan',
  'penghasilan': 'Pendapatan',
  'pendapatan': 'Pendapatan',
  'uang saku': 'Pendapatan',
  'uang jajan': 'Pendapatan',
  'uang kiriman': 'Pendapatan',
  'uang gedek': 'Pendapatan',
  'uang lebaran': 'Hadiah',
  'hadiah': 'Hadiah',
  'rejeki': 'Hadiah',
  'dividen': 'Investasi',
  'uang': 'Lainnya'
};

// Daftar akun umum yang dikenali
const ACCOUNTS = {
  'tunai': 'Dompet Tunai',
  'cash': 'Dompet Tunai',
  'dompet': 'Dompet Tunai',
  'uang': 'Dompet Tunai',
  'gopay': 'Gopay',
  'ovo': 'OVO',
  'dana': 'DANA',
  'shopeepay': 'ShopeePay',
  'linkaja': 'LinkAja',
  'bca': 'Rekening BCA',
  'mandiri': 'Rekening Mandiri',
  'bni': 'Rekening BNI',
  'bri': 'Rekening BRI',
  'rekening': 'Rekening',
  'bank': 'Rekening',
  'btpn': 'Rekening BTPN',
  'permata': 'Rekening Permata',
  'cimb': 'Rekening CIMB',
  'btn': 'Rekening BTN',
  'bri syariah': 'Rekening BRI Syariah',
  'bni syariah': 'Rekening BNI Syariah',
  'mandiri syariah': 'Rekening Mandiri Syariah',
  'gopay syariah': 'Gopay Syariah',
  'linkaja syariah': 'LinkAja Syariah',
  'koperasi': 'Koperasi',
  'tabungan': 'Tabungan',
  'deposito': 'Deposito',
  'emoney': 'E-Money',
  'kartu kredit': 'Kartu Kredit',
  'credit card': 'Kartu Kredit'
};

/**
 * Fungsi untuk mengenali format pesan alami dari pengguna
 * Format umum: "deskripsi jumlah nominal akun"
 * Contoh: "Makan siang nasi padang 25rb pakai gopay"
 */
function parseNaturalMessage(message) {
  try {
    // Validasi input
    if (!message || typeof message !== 'string') {
      return null;
    }
    
    // Normalisasi pesan
    const normalizedMessage = message.toLowerCase().trim();
    
    if (!normalizedMessage) {
      return null;
    }
    
    // Cari pola format khusus seperti '2jt5', '2rb5', dsb
    const specialAmountRegex = /(\d+)(jt|rb|[kKmM])(\d+)\b/gi;
    const specialMatches = [...normalizedMessage.matchAll(specialAmountRegex)];
    
    let amountText;
    if (specialMatches.length > 0) {
      // Gunakan format khusus pertama yang ditemukan
      amountText = specialMatches[0][0];
    } else {
      // Ekstrak jumlah uang - perbaiki regex agar bisa menangani format seperti '25rb', '2k', '2ribu', '2jt', '2,5jt', dll
      const amountRegex = /(Rp\s*)?(\d+(?:[.,]\d+)*(?:[.,]\d+)?|\d+)(\s*)(jt|jeti|juta|rb|ribu|[kKmM])?/gi;
      const amountMatches = normalizedMessage.match(amountRegex);
      
      if (!amountMatches || amountMatches.length === 0) {
        // Periksa apakah ini permintaan input transaksi tanpa jumlah yang jelas
        if (normalizedMessage.match(/(catat|tambah|input|masukkan|rekam|simpan|ingat)/i)) {
          // Jika ditemukan pola seperti "catat makan siang 25rb"
          const amountMatch = normalizedMessage.match(/(\d+(?:[.,]\d+)*(?:[.,]\d+)?|\d+)(\s*)(jt|jeti|juta|rb|ribu|[kKmM])?/gi);
          if (amountMatch && amountMatch.length > 0) {
            amountText = amountMatch[0].trim();
          }
        }
        
        if (!amountText) {
          return null; // Tidak ditemukan jumlah uang
        }
      } else {
        // Ambil jumlah uang pertama
        amountText = amountMatches[0].trim();
      }
    }
    
    // Bersihkan jumlah uang dari simbol/format
    let amount = cleanAmount(amountText);
    
    if (isNaN(amount) || amount <= 0) {
      return null;
    }
    
    // Temukan posisi jumlah uang dalam pesan
    // Gunakan indexOf dengan penanganan khusus untuk string yang mungkin muncul lebih dari sekali
    const amountIndex = normalizedMessage.indexOf(amountText.toLowerCase());
    
    // Ekstrak bagian deskripsi (sebelum atau setelah jumlah uang)
    let descriptionText;
    if (amountIndex === 0) {
      // Jika jumlah uang di awal, ambil sisanya sebagai deskripsi
      descriptionText = normalizedMessage.substring(amountText.length).trim();
    } else {
      // Ambil bagian sebelum jumlah uang sebagai deskripsi
      descriptionText = normalizedMessage.substring(0, amountIndex).trim();
    }
    
    // Jika deskripsi kosong, coba pola lain
    if (!descriptionText) {
      // Cek pola seperti "catat makan siang 25rb"
      if (normalizedMessage.startsWith('catat ') || normalizedMessage.startsWith('input ') || normalizedMessage.startsWith('tambah ') || 
          normalizedMessage.startsWith('rekam ') || normalizedMessage.startsWith('masukkan ')) {
        const parts = normalizedMessage.replace(amountText.toLowerCase(), '').replace(/catat|input|tambah|rekam|masukkan|simpan|ingat/, '').trim().split(' ');
        descriptionText = parts.join(' ');
      }
    }
    
    // Pisahkan deskripsi menjadi kata-kata dan bersihkan
    const descriptionWords = descriptionText.split(/\s+/).filter(word => word.length > 0);
    
    // Identifikasi akun jika disebutkan
    let account = null;
    for (const word of [...descriptionWords].reverse()) { // Gunakan reverse untuk memeriksa kata terakhir dulu
      if (word.includes('pakai') || word.includes('dari') || word.includes('akun')) {
        // Ambil kata berikutnya sebagai nama akun
        const accountIndex = descriptionWords.indexOf(word);
        if (accountIndex < descriptionWords.length - 1) {
          const potentialAccount = descriptionWords[accountIndex + 1];
          if (ACCOUNTS[potentialAccount]) {
            account = ACCOUNTS[potentialAccount];
            // Hapus bagian akun dari deskripsi
            descriptionWords.splice(accountIndex);
            descriptionText = descriptionWords.join(' ');
            break;
          }
        }
      } else {
        // Cek apakah kata tersebut adalah nama akun
        if (ACCOUNTS[word]) {
          account = ACCOUNTS[word];
          // Hapus akun dari deskripsi
          descriptionWords.splice(descriptionWords.indexOf(word), 1);
          descriptionText = descriptionWords.join(' ');
          break;
        }
      }
    }
    
    // Cek frasa umum untuk akun
    const accountPhrases = [
      { pattern: /pakai\s+(\w+)/, accountMap: ACCOUNTS },
      { pattern: /dari\s+(\w+)/, accountMap: ACCOUNTS },
      { pattern: /di\s+(\w+)/, accountMap: ACCOUNTS },
      { pattern: /akun\s+(\w+)/, accountMap: ACCOUNTS },
      { pattern: /rekening\s+(\w+)/, accountMap: ACCOUNTS }
    ];
    
    for (const phrase of accountPhrases) {
      const match = normalizedMessage.match(phrase.pattern);
      if (match && match[1]) {
        const matchedAccountKey = match[1];
        if (ACCOUNTS[matchedAccountKey]) {
          account = ACCOUNTS[matchedAccountKey];
          break;
        }
      }
    }
    
    // Cek kategori berdasarkan deskripsi
    let category = null;
    const relevantWords = descriptionText.split(/\s+/).slice(0, 10); // Ambil maksimal 10 kata pertama
    
    for (const word of relevantWords) {
      if (CATEGORIES[word]) {
        category = CATEGORIES[word];
        break;
      }
    }
    
    // Jika tidak ada kategori yang dikenali, coba cocokan frasa panjang
    if (!category) {
      const categoryPhrases = Object.keys(CATEGORIES);
      for (const phrase of categoryPhrases) {
        if (normalizedMessage.includes(phrase)) {
          category = CATEGORIES[phrase];
          break;
        }
      }
    }
    
    // Jika tidak ada kategori yang dikenali, gunakan kategori umum
    if (!category) {
      category = 'Lainnya';
    }
    
    // Tentukan tipe transaksi (pemasukan/pengeluaran)
    // Periksa frasa-frasa khusus untuk pemasukan
    let type = 'expense'; // Default ke pengeluaran
    
    // Cek apakah ada frasa yang menunjukkan pemasukan
    const incomeIndicators = [
      'dapet', 'dapat', 'dpt', 'dptkan', 'terima', 'menerima', 'masuk', 'pemasukan', 'income', 
      'gaji', 'upah', 'penghasilan', 'pendapatan', 'bonus', 'hadiah', 'thr', 'insentif', 
      'komisi', 'uang lembur', 'uang jajan', 'uang saku', 'uang kiriman', 'uang dari',
      'dari mama', 'dari papa', 'dari ortu', 'dari ibu', 'dari ayah', 'dari keluarga',
      'hasil kerja', 'hasil jualan', 'uang lebaran', 'duit', 'uang', 'receh', 'duit saku',
      'uang gedek', 'uang panas', 'uang gede', 'masukin duit', 'masukin uang', 
      'masukin duitnya', 'masukin uangnya', 'masukin', 'masuk', 'ngehasilin', 'hasil'
    ];
    
    const expenseIndicators = [
      'beli', 'belanja', 'bayar', 'keluar', 'pengeluaran', 'habis', 'kluar', 'ngeluarin',
      'jajan', 'makan', 'minum', 'ongkir', 'ongkos', 'ongkosan', 'ongkos kirim', 'ongkir',
      'ongkirnya', 'ongkosnya', 'biaya', 'pengeluaran', 'pakai', 'pake', 'ngabisin',
      'keluarkan', 'uangnya', 'uangnya buat', 'uangnya buat bayar', 'uangnya buat beli',
      'uang keluar', 'uang habis', 'uang terpakai', 'terpakai', 'terpakainya', 'pake uang',
      'pake duit', 'keluarin duit', 'keluarin uang', 'dikeluarkan'
    ];
    
    const lowerMessage = normalizedMessage.toLowerCase();
    
    // Jika pesan mengandung indikator pemasukan
    let hasIncomeIndicator = false;
    let hasExpenseIndicator = false;
    
    for (const indicator of incomeIndicators) {
      if (lowerMessage.includes(indicator)) {
        hasIncomeIndicator = true;
        break;
      }
    }
    
    for (const indicator of expenseIndicators) {
      if (lowerMessage.includes(indicator)) {
        hasExpenseIndicator = true;
        break;
      }
    }
    
    // Jika ada indikator pemasukan dan tidak ada indikator pengeluaran, atau kategori termasuk pemasukan
    if ((hasIncomeIndicator && !hasExpenseIndicator) || 
        category === 'Pendapatan' || category === 'Bonus' || 
        category === 'Hadiah' || category === 'Investasi' || category === 'Dividen') {
      type = 'income';
    } else if ((hasExpenseIndicator && !hasIncomeIndicator) || type !== 'income') {
      type = 'expense';
    }
    
    return {
      description: capitalizeFirstLetter(descriptionText.trim()),
      amount: parseFloat(amount),
      type: type,
      category: category,
      account: account || 'Dompet Tunai' // Gunakan akun default jika tidak ditemukan
    };
  } catch (error) {
    console.error('Error in parseNaturalMessage:', error);
    return null;
  }
}

/**
 * Fungsi untuk membersihkan format jumlah uang
 */
function cleanAmount(amountText) {
  // Hapus simbol Rupiah (Rp) atau karakter lain dan trim
  // Ganti kemunculan 'Rp' (tidak case-sensitive) dan spasi
  let cleaned = amountText.replace(/Rp/gi, '').replace(/\s/g, '').trim();
  
  // Tangani format juta (jt, jeti, juta) sebelum parsing angka
  if (cleaned.includes('jt') || cleaned.includes('jeti') || cleaned.includes('juta')) {
    let numberPart = cleaned.replace(/jt|jeti|juta/g, '');
    // Hapus karakter non-numerik kecuali titik dan koma
    numberPart = numberPart.replace(/[^\d.,]/g, '');
    // Ganti koma dengan titik untuk desimal
    numberPart = numberPart.replace(/,/g, '.');
    // Untuk format seperti '2jt5', kita perlu memecah dan menangani tiap bagian
    if (numberPart.includes('.')) {
      // Pisahkan bagian sebelum dan sesudah titik
      const parts = numberPart.split('.');
      if (parts.length === 2 && !isNaN(parseFloat(parts[0])) && !isNaN(parseFloat(parts[1]))) {
        // Format seperti '2.5jt' -> 2.5 juta
        const floatVal = parseFloat(numberPart);
        return isNaN(floatVal) ? 0 : floatVal * 1000000;
      } else if (parts.length === 2 && isNaN(parseFloat(parts[1]))) {
        // Format seperti '2jt5' -> 2,5 juta, dengan '5' sebagai bagian desimal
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
  
  // Tangani format ribu (rb, ribu)
  else if (cleaned.includes('rb') || cleaned.includes('ribu')) {
    let numberPart = cleaned.replace(/rb|ribu/g, '');
    // Hapus karakter non-numerik kecuali titik dan koma
    numberPart = numberPart.replace(/[^\d.,]/g, '');
    // Ganti koma dengan titik untuk desimal
    numberPart = numberPart.replace(/,/g, '.');
    // Untuk format seperti '25rb' atau '2.5rb'
    if (numberPart.includes('.')) {
      const parts = numberPart.split('.');
      if (parts.length === 2 && !isNaN(parseFloat(parts[0])) && !isNaN(parseFloat(parts[1]))) {
        // Format seperti '2.5rb' -> 2.5 ribu
        const floatVal = parseFloat(numberPart);
        return isNaN(floatVal) ? 0 : floatVal * 1000;
      } else if (parts.length === 2 && isNaN(parseFloat(parts[1]))) {
        // Format seperti '2rb5' -> 2.5 ribu
        const firstNum = parseInt(parts[0]);
        let secondNum = parseFloat('0.' + parts[1]);
        if (isNaN(secondNum)) secondNum = 0;
        const total = firstNum + secondNum;
        return total * 1000;
      } else {
        const floatVal = parseFloat(numberPart);
        return isNaN(floatVal) ? 0 : floatVal * 1000;
      }
    } else {
      // Format seperti '25rb' -> 25 ribu = 25000
      const floatVal = parseFloat(numberPart);
      return isNaN(floatVal) ? 0 : floatVal * 1000;
    }
  }
  
  // Tangani format k (ribu) dan M (juta), termasuk format desimal seperti 2,5k
  else if (cleaned.includes('k') || cleaned.includes('K')) {
    let numberPart = cleaned.replace(/[kK]/g, '');
    // Hapus karakter non-numerik kecuali titik dan koma
    numberPart = numberPart.replace(/[^\d.,]/g, '');
    // Ganti koma dengan titik untuk desimal
    numberPart = numberPart.replace(/,/g, '.');
    // Untuk format seperti '2.5k', '2,5k', atau '2k5'
    if (numberPart.includes('.')) {
      const parts = numberPart.split('.');
      if (parts.length === 2 && !isNaN(parseFloat(parts[0])) && !isNaN(parseFloat(parts[1]))) {
        // Format seperti '2.5k' atau '2,5k' -> 2.5 ribu
        const floatVal = parseFloat(numberPart);
        return isNaN(floatVal) ? 0 : floatVal * 1000;
      } else if (parts.length === 2 && isNaN(parseFloat(parts[1]))) {
        // Format seperti '2k5' -> 2.5 ribu
        const firstNum = parseInt(parts[0]);
        let secondNum = parseFloat('0.' + parts[1]);
        if (isNaN(secondNum)) secondNum = 0;
        const total = firstNum + secondNum;
        return total * 1000;
      } else {
        const floatVal = parseFloat(numberPart);
        return isNaN(floatVal) ? 0 : floatVal * 1000;
      }
    } else {
      const floatVal = parseFloat(numberPart);
      return isNaN(floatVal) ? 0 : floatVal * 1000;
    }
  } else if (cleaned.includes('m') || cleaned.includes('M')) {
    let numberPart = cleaned.replace(/[mM]/g, '');
    // Hapus karakter non-numerik kecuali titik dan koma
    numberPart = numberPart.replace(/[^\d.,]/g, '');
    // Ganti koma dengan titik untuk desimal
    numberPart = numberPart.replace(/,/g, '.');
    // Untuk format seperti '2.5m', '2,5m', atau '2m5'
    if (numberPart.includes('.')) {
      const parts = numberPart.split('.');
      if (parts.length === 2 && !isNaN(parseFloat(parts[0])) && !isNaN(parseFloat(parts[1]))) {
        // Format seperti '2.5m' atau '2,5m' -> 2.5 juta
        const floatVal = parseFloat(numberPart);
        return isNaN(floatVal) ? 0 : floatVal * 1000000;
      } else if (parts.length === 2 && isNaN(parseFloat(parts[1]))) {
        // Format seperti '2m5' -> 2.5 juta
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
  
  // Hapus titik ribuan (selain titik desimal terakhir)
  const parts = cleaned.split('.');
  if (parts.length > 2) {
    // Jika lebih dari satu titik, asumsikan semua titik kecuali terakhir adalah ribuan
    const lastPart = parts.pop(); // Ambil bagian terakhir (desimal)
    cleaned = parts.join('') + '.' + lastPart; // Gabungkan sisanya dan tambahkan desimal
  }
  
  return parseFloat(cleaned);
}

/**
 * Fungsi untuk mengonversi huruf pertama menjadi kapital
 */
function capitalizeFirstLetter(string) {
  if (!string) return '';
  return string.charAt(0).toUpperCase() + string.slice(1);
}

// Fungsi untuk mengenali permintaan Cek Cepat
function identifyQuickCheckRequest(message) {
  const normalizedMessage = message.toLowerCase().trim();
  
  // Cek apakah permintaan adalah untuk cek saldo
  if (normalizedMessage.includes('saldo') && (
      normalizedMessage.includes('berapa') || 
      normalizedMessage.includes('sekarang') || 
      normalizedMessage.includes('kini') || 
      normalizedMessage.includes('total') ||
      normalizedMessage.includes('tersisa') ||
      normalizedMessage.includes('tinggal') ||
      normalizedMessage.includes('jumlah') ||
      normalizedMessage.includes('keseluruhan') ||
      normalizedMessage.includes('seluruh') ||
      normalizedMessage.includes('semua')
    )) {
    return {
      type: 'balance_check',
      description: 'cek saldo saat ini'
    };
  }
  
  // Variasi perintah cek saldo
  if (normalizedMessage.match(/\b(saldo\s+saat\s+ini|total\s+saldo|uangku|uang\s+saya|uangku\s+berapa|saldoku|uangku\s+tinggal|uangku\s+sekarang)\b/)) {
    return {
      type: 'balance_check',
      description: 'cek saldo saat ini'
    };
  }
  
  // Cek apakah permintaan adalah untuk cek pengeluaran hari ini
  if ((normalizedMessage.includes('pengeluaran') || normalizedMessage.includes('uang keluar') || normalizedMessage.includes('belanja') || normalizedMessage.includes('uang terpakai')) && 
      (normalizedMessage.includes('hari') && (normalizedMessage.includes('ini') || normalizedMessage.includes('sekarang') || normalizedMessage.includes('kemarin')))) {
    return {
      type: 'daily_expense_check',
      description: 'cek pengeluaran hari ini'
    };
  }
  
  // Variasi perintah cek pengeluaran hari ini
  if (normalizedMessage.match(/\b(pengeluaran\s+hari\s+ini|uang\s+keluar\s+hari\s+ini|uang\s+keluar|belanja\s+hari\s+ini|uang\s+terpakai\s+hari\s+ini|pengeluaranku\s+hari\s+ini)\b/)) {
    return {
      type: 'daily_expense_check',
      description: 'cek pengeluaran hari ini'
    };
  }
  
  // Cek apakah permintaan adalah untuk cek sisa budget
  if ((normalizedMessage.includes('sisa') || normalizedMessage.includes('budget') || normalizedMessage.includes('anggaran')) && 
      (normalizedMessage.includes('makan') || normalizedMessage.includes('makanan') || normalizedMessage.includes('makanan & minum'))) {
    return {
      type: 'remaining_budget_check',
      description: 'cek sisa budget makanan',
      category: 'Makanan'
    };
  }
  
  // Variasi perintah cek sisa budget untuk makanan
  if (normalizedMessage.match(/\b(sisa\s+budget\s+makan|sisa\s+anggaran\s+makan|anggaran\s+makan\s+tinggal|budget\s+makan\s+tinggal|sisa\s+uang\s+makan)\b/)) {
    return {
      type: 'remaining_budget_check',
      description: 'cek sisa budget makanan',
      category: 'Makanan'
    };
  }
  
  // Cek pengeluaran harian lainnya
  if (normalizedMessage.match(/\b(pengeluaran\s+hari|uang\s+keluar\s+hari|belanja\s+hari|uang\s+terpakai\s+hari)\b/)) {
    return {
      type: 'daily_expense_check',
      description: 'cek pengeluaran hari ini'
    };
  }
  
  // Cek sisa budget untuk kategori tertentu
  if ((normalizedMessage.includes('sisa') || normalizedMessage.includes('budget') || normalizedMessage.includes('anggaran')) && 
      normalizedMessage.includes('bulan') && 
      (normalizedMessage.includes('makan') || normalizedMessage.includes('transport') || normalizedMessage.includes('transportasi') || 
       normalizedMessage.includes('tagihan') || normalizedMessage.includes('pendidikan') || normalizedMessage.includes('hiburan') ||
       normalizedMessage.includes('wisata') || normalizedMessage.includes('kesehatan') || normalizedMessage.includes('perawatan') ||
       normalizedMessage.includes('pajak') || normalizedMessage.includes('belanja'))) {
    // Ekstrak kategori dari pesan
    const categoryMatch = normalizedMessage.match(/(makan|makanan|transport|transportasi|tagihan|pendidikan|hiburan|wisata|kesehatan|perawatan|pajak|belanja)/i);
    if (categoryMatch) {
      const categoryKey = categoryMatch[1];
      const fullCategory = CATEGORIES[categoryKey] || categoryKey.charAt(0).toUpperCase() + categoryKey.slice(1);
      
      return {
        type: 'remaining_budget_check',
        description: `cek sisa budget ${fullCategory}`,
        category: fullCategory
      };
    }
  }
  
  // Variasi perintah untuk cek sisa budget
  if (normalizedMessage.match(/\b(sisa\s+anggaran|sisa\s+budget|budget\s+tinggal|anggaran\s+tinggal)\b/) && 
      (normalizedMessage.includes('makan') || normalizedMessage.includes('transport') || normalizedMessage.includes('tagihan') || 
       normalizedMessage.includes('pendidikan') || normalizedMessage.includes('hiburan') || normalizedMessage.includes('wisata') ||
       normalizedMessage.includes('kesehatan') || normalizedMessage.includes('pajak') || normalizedMessage.includes('belanja'))) {
    const categoryMatch = normalizedMessage.match(/(makan|transport|transportasi|tagihan|pendidikan|hiburan|wisata|kesehatan|perawatan|pajak|belanja)/i);
    if (categoryMatch) {
      const categoryKey = categoryMatch[1];
      const fullCategory = CATEGORIES[categoryKey] || categoryKey.charAt(0).toUpperCase() + categoryKey.slice(1);
      
      return {
        type: 'remaining_budget_check',
        description: `cek sisa budget ${fullCategory}`,
        category: fullCategory
      };
    }
  }
  
  // Cek penghasilan bulan ini
  if (normalizedMessage.match(/(penghasilan|pemasukan|gaji|pendapatan|masuk|income)\s+(bulan|ini|sekarang|bulan\s+ini)/)) {
    return {
      type: 'monthly_income_check',
      description: 'cek penghasilan bulan ini'
    };
  }
  
  // Cek pemasukan minggu ini
  if (normalizedMessage.match(/(pemasukan|penghasilan|uang\s+masuk|income)\s+(minggu|pekan)/i)) {
    return {
      type: 'weekly_income_check',
      description: 'cek pemasukan minggu ini'
    };
  }
  
  // Cek laporan mingguan
  if (normalizedMessage.match(/\b(laporan\s+minggu|cek\s+minggu|ringkasan\s+minggu|minggu\s+ini)\b/)) {
    return {
      type: 'weekly_report_check',
      description: 'cek laporan mingguan'
    };
  }
  
  // Cek rekomendasi keuangan
  if (normalizedMessage.match(/\b(rekomendasi|saran|anjuran|saran\s+keuangan|tips\s+keuangan)\b/)) {
    return {
      type: 'financial_recommendation_check',
      description: 'cek rekomendasi keuangan'
    };
  }
  
  // Cek tujuan keuangan
  if (normalizedMessage.match(/\b(tujuan|goal|financial\s+goal|tabungan|rencana|rencana\s+keuangan)\b/)) {
    return {
      type: 'financial_goals_check',
      description: 'cek tujuan keuangan'
    };
  }
  
  // Cek akun
  if (normalizedMessage.match(/\b(akun\s+saya|rekening|dompet|saldo\s+rekening|cek\s+akun)\b/)) {
    return {
      type: 'account_check',
      description: 'cek daftar akun'
    };
  }
  
  // Cek grafik keuangan
  if (normalizedMessage.match(/\b(grafik|chart|visualisasi|data\s+keuangan|tren\s+keuangan)\b/)) {
    return {
      type: 'financial_chart_check',
      description: 'cek grafik keuangan'
    };
  }
  
  // Cek proyeksi keuangan
  if (normalizedMessage.match(/\b(proyeksi|perkiraan|prediksi|uang\s+bulan\s+depan)\b/)) {
    return {
      type: 'financial_projection_check',
      description: 'cek proyeksi keuangan'
    };
  }
  
  // Cek rekap harian
  if (normalizedMessage.match(/\b(rekap|ringkasan|summary|laporan)\s+(harian|daily|sehari|per\s+hari|tiap\s+hari)\b/i) || 
      normalizedMessage.includes('rekap hari ini') || 
      normalizedMessage.includes('ringkasan hari ini') ||
      normalizedMessage.includes('summary harian') ||
      normalizedMessage.includes('laporan harian')) {
    return {
      type: 'daily_summary_check',
      description: 'cek rekap harian'
    };
  }
  
  // Cek rekap mingguan
  if (normalizedMessage.match(/\b(rekap|ringkasan|summary|laporan)\s+(mingguan|weekly|seminggu|per\s+minggu|tiap\s+minggu)\b/i) || 
      normalizedMessage.includes('rekap minggu ini') || 
      normalizedMessage.includes('ringkasan minggu ini') ||
      normalizedMessage.includes('summary mingguan') ||
      normalizedMessage.includes('laporan mingguan') ||
      normalizedMessage.includes('cek mingguan') ||
      normalizedMessage.includes('ringkasan mingguan')) {
    return {
      type: 'weekly_summary_check',
      description: 'cek rekap mingguan'
    };
  }
  
  // Cek rekap bulanan
  if (normalizedMessage.match(/\b(rekap|ringkasan|summary|laporan)\s+(bulanan|monthly|sebulan|per\s+bulan|tiap\s+bulan)\b/i) || 
      normalizedMessage.includes('rekap bulan ini') || 
      normalizedMessage.includes('ringkasan bulan ini') ||
      normalizedMessage.includes('summary bulanan') ||
      normalizedMessage.includes('laporan bulanan') ||
      normalizedMessage.includes('cek bulanan') ||
      normalizedMessage.includes('ringkasan bulanan')) {
    return {
      type: 'monthly_summary_check',
      description: 'cek rekap bulanan'
    };
  }
  
  // Cek rekap tahunan
  if (normalizedMessage.match(/\b(rekap|ringkasan|summary|laporan)\s+(tahunan|yearly|setahun|per\s+tahun|tiap\s+tahun)\b/i) || 
      normalizedMessage.includes('rekap tahun ini') || 
      normalizedMessage.includes('ringkasan tahun ini') ||
      normalizedMessage.includes('summary tahunan') ||
      normalizedMessage.includes('laporan tahunan') ||
      normalizedMessage.includes('cek tahunan') ||
      normalizedMessage.includes('ringkasan tahunan')) {
    return {
      type: 'yearly_summary_check',
      description: 'cek rekap tahunan'
    };
  }
  
  // Permintaan file PDF
  if (normalizedMessage.match(/\b(pdf|file\s+pdf|dokumen\s+pdf|unduh\s+pdf|download\s+pdf)\b/i) || 
      normalizedMessage.includes('export pdf') || 
      normalizedMessage.includes('buat pdf') ||
      normalizedMessage.includes('pdf laporan') ||
      normalizedMessage.includes('cetak pdf') ||
      normalizedMessage.includes('simpan pdf')) {
    return {
      type: 'pdf_export_request',
      description: 'permintaan file PDF'
    };
  }
  
  // Permintaan file Excel
  if (normalizedMessage.match(/\b(excel|file\s+excel|xlsx|xls|spreadsheet|file\s+spreadsheet|dokumen\s+excel)\b/i) || 
      normalizedMessage.includes('export excel') || 
      normalizedMessage.includes('buat excel') ||
      normalizedMessage.includes('file excel') ||
      normalizedMessage.includes('format excel') ||
      normalizedMessage.includes('download excel') ||
      normalizedMessage.includes('unduh excel') ||
      normalizedMessage.includes('file xlsx') ||
      normalizedMessage.includes('file xls')) {
    return {
      type: 'excel_export_request',
      description: 'permintaan file Excel'
    };
  }
  
  // Permintaan file laporan umum (bisa PDF atau Excel)
  if (normalizedMessage.match(/\b(laporan|report|file\s+laporan|dokumen|export|ekspor|unduh|download)\b/i) && 
      normalizedMessage.match(/\b(format|pdf|excel|xlsx|xls|file)\b/i)) {
    return {
      type: 'report_export_request',
      description: 'permintaan file laporan'
    };
  }
  
  return null; // Bukan permintaan Cek Cepat
}

module.exports = {
  parseNaturalMessage,
  CATEGORIES,
  ACCOUNTS,
  cleanAmount, // Tambahkan fungsi ini untuk keperluan testing
  identifyQuickCheckRequest
};