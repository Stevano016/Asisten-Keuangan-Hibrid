// Test script untuk memverifikasi struktur tabel dan isi menggunakan Sequelize
const db = require('./config/db');
const User = require('./api/models/User');
const Transaction = require('./api/models/Transaction');
const FinancialGoal = require('./api/models/FinancialGoal');
const Account = require('./api/models/Account');
const { DataTypes } = require('sequelize');

async function verifyTables() {
  try {
    console.log('Menghubungkan ke database...');
    await db.authenticate();
    console.log('✓ Koneksi berhasil\n');

    // Daftar model yang seharusnya ada
    const models = [
      { name: 'User', model: User },
      { name: 'Transaction', model: Transaction },
      { name: 'FinancialGoal', model: FinancialGoal },
      { name: 'Account', model: Account }
    ];
    
    console.log('Memeriksa keberadaan tabel dan model...');
    for (const { name, model } of models) {
      try {
        // Cek apakah tabel bisa diakses dengan mencoba menghitung jumlah baris
        const count = await model.count();
        console.log(`✓ Tabel ${name}s: ditemukan dalam model (jumlah baris: ${count})`);
      } catch (error) {
        console.log(`✗ Tabel ${name}s: TIDAK DITEMUKAN - ${error.message}`);
      }
    }

    // Tampilkan struktur dari setiap model
    console.log('\nMemeriksa struktur model...');
    
    for (const { name, model } of models) {
      console.log(`\n📋 Struktur model ${name}:`);
      const attributes = model.getAttributes();
      Object.keys(attributes).forEach(attrName => {
        const attr = attributes[attrName];
        console.log(`  - ${attrName}: ${attr.type.toString()} ${!attr.allowNull ? '(NOT NULL)' : '(NULL)'} ${attr.defaultValue ? `(Default: ${attr.defaultValue})` : ''}`);
      });
    }

    // Tampilkan beberapa contoh data dari setiap model
    console.log('\nMemeriksa contoh data dari setiap model...');
    
    for (const { name, model } of models) {
      try {
        const rows = await model.findAll({ limit: 2 });
        
        console.log(`\n📊 Contoh data dari ${name}s:`);
        if (rows.length > 0) {
          rows.forEach((row, index) => {
            console.log(`  ${index + 1}.`, row.toJSON());
          });
        } else {
          console.log(`  - Tidak ada data`);
        }
      } catch (error) {
        console.log(`✗ Gagal mendapatkan data dari ${name}s: ${error.message}`);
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