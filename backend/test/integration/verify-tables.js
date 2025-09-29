// Test script untuk memverifikasi struktur tabel dan isi
const db = require('./config/db');

async function verifyTables() {
  try {
    console.log('Menghubungkan ke database...');
    await db.authenticate();
    console.log('✓ Koneksi berhasil\n');

    // Daftar tabel yang seharusnya ada
    const expectedTables = ['Users', 'Transactions', 'FinancialGoals', 'Accounts'];
    
    console.log('Memeriksa keberadaan tabel...');
    for (const table of expectedTables) {
      try {
        // Mengecek apakah tabel ada dengan mencoba menghitung jumlah baris
        const [results] = await db.query(`SELECT COUNT(*) as count FROM \`${table}\``, {
          type: db.QueryTypes.SELECT
        });
        
        console.log(`✓ Tabel ${table}: ditemukan (jumlah baris: ${results[0].count})`);
      } catch (error) {
        console.log(`✗ Tabel ${table}: TIDAK DITEMUKAN - ${error.message}`);
      }
    }

    // Tampilkan struktur dari setiap tabel
    console.log('\nMemeriksa struktur tabel...');
    
    for (const table of expectedTables) {
      try {
        const [columns] = await db.query(`DESCRIBE \`${table}\``, {
          type: db.QueryTypes.SELECT
        });
        
        console.log(`\n📋 Struktur tabel ${table}:`);
        columns.forEach(col => {
          console.log(`  - ${col.Field}: ${col.Type} ${col.Null === 'NO' ? '(NOT NULL)' : '(NULL)'} ${col.Default ? `(Default: ${col.Default})` : ''}`);
        });
      } catch (error) {
        console.log(`✗ Gagal mendapatkan struktur tabel ${table}: ${error.message}`);
      }
    }

    // Tampilkan beberapa contoh data dari setiap tabel
    console.log('\nMemeriksa contoh data dari setiap tabel...');
    
    for (const table of expectedTables) {
      try {
        const [rows] = await db.query(`SELECT * FROM \`${table}\` LIMIT 2`, {
          type: db.QueryTypes.SELECT
        });
        
        console.log(`\n📊 Contoh data dari ${table}:`);
        if (rows.length > 0) {
          rows.forEach((row, index) => {
            console.log(`  ${index + 1}.`, row);
          });
        } else {
          console.log(`  - Tidak ada data`);
        }
      } catch (error) {
        console.log(`✗ Gagal mendapatkan data dari ${table}: ${error.message}`);
      }
    }
    
    console.log('\n✅ Pemeriksaan selesai!');
  } catch (error) {
    console.error('❌ Error saat memverifikasi tabel:', error.message);
  } finally {
    await db.close();
  }
}

verifyTables();