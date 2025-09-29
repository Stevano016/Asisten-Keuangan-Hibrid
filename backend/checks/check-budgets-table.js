// Script untuk memeriksa struktur tabel budgets
const db = require('./config/db');

async function checkBudgetsTable() {
  try {
    console.log('Connecting to database...');
    await db.authenticate();
    console.log('✓ Connected successfully\n');

    // Periksa apakah tabel budgets ada
    console.log('Checking if budgets table exists...');
    const [tables] = await db.query(
      \"SHOW TABLES LIKE 'Budgets'\", 
      { type: db.QueryTypes.SELECT }
    );
    
    if (tables && Object.keys(tables).length > 0) {
      console.log('✓ Table Budgets exists');
    } else {
      console.log('✗ Table Budgets does NOT exist');
      return;
    }

    // Periksa struktur tabel budgets
    console.log('\\nChecking table structure...');
    const [columns] = await db.query(
      'DESCRIBE Budgets', 
      { type: db.QueryTypes.SELECT }
    );
    
    console.log('Table Budgets structure:');
    columns.forEach(col => {
      console.log(`  - ${col.Field}: ${col.Type} ${col.Null === 'NO' ? 'NOT NULL' : 'NULL'} ${col.Key} ${col.Default ? `DEFAULT ${col.Default}` : ''}`);
    });

    // Periksa jumlah data dalam tabel
    console.log('\\nChecking data count...');
    const [countResult] = await db.query(
      'SELECT COUNT(*) as count FROM Budgets', 
      { type: db.QueryTypes.SELECT }
    );
    
    console.log(`Total rows in Budgets table: ${countResult[0].count}`);

    // Tampilkan beberapa data sample jika ada
    if (countResult[0].count > 0) {
      console.log('\\nSample data (first 3 rows):');
      const [sampleData] = await db.query(
        'SELECT * FROM Budgets LIMIT 3', 
        { type: db.QueryTypes.SELECT }
      );
      
      sampleData.forEach((row, index) => {
        console.log(`  ${index + 1}.`, row);
      });
    } else {
      console.log('\\nNo data found in Budgets table');
    }

  } catch (error) {
    console.error('Error checking budgets table:', error.message);
  } finally {
    await db.close();
  }
}

checkBudgetsTable();