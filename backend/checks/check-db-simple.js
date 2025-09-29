const mysql = require('mysql2');
require('dotenv').config();

// Konfigurasi koneksi database
const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'asisten_keuangan',
  port: process.env.DB_PORT || 3306
});

console.log('Connecting to database...');

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to database:', err.message);
    process.exit(1);
  }
  
  console.log('✓ Connected successfully\n');
  
  // Periksa apakah tabel Budgets ada
  console.log('Checking if Budgets table exists...');
  connection.query(\"SHOW TABLES LIKE 'Budgets'\", (err, results) => {
    if (err) {
      console.error('Error checking tables:', err.message);
      connection.end();
      return;
    }
    
    if (results.length > 0) {
      console.log('✓ Table Budgets exists');
    } else {
      console.log('✗ Table Budgets does NOT exist');
      connection.end();
      return;
    }
    
    // Periksa struktur tabel
    console.log('\nChecking table structure...');
    connection.query('DESCRIBE Budgets', (err, columns) => {
      if (err) {
        console.error('Error describing table:', err.message);
        connection.end();
        return;
      }
      
      console.log('Table Budgets structure:');
      columns.forEach(col => {
        console.log(`  - ${col.Field}: ${col.Type} ${col.Null === 'NO' ? 'NOT NULL' : 'NULL'} ${col.Key} ${col.Default ? `DEFAULT ${col.Default}` : ''}`);
      });
      
      // Periksa jumlah data
      console.log('\nChecking data count...');
      connection.query('SELECT COUNT(*) as count FROM Budgets', (err, countResults) => {
        if (err) {
          console.error('Error counting data:', err.message);
          connection.end();
          return;
        }
        
        console.log(`Total rows in Budgets table: ${countResults[0].count}`);
        
        // Tampilkan sample data jika ada
        if (countResults[0].count > 0) {
          console.log('\nSample data (first 3 rows):');
          connection.query('SELECT * FROM Budgets LIMIT 3', (err, sampleResults) => {
            if (err) {
              console.error('Error getting sample data:', err.message);
            } else {
              sampleResults.forEach((row, index) => {
                console.log(`  ${index + 1}.`, row);
              });
            }
            connection.end();
          });
        } else {
          console.log('\nNo data found in Budgets table');
          connection.end();
        }
      });
    });
  });
});