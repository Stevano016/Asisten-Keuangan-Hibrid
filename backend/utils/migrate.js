const { readdir } = require('fs').promises;
const { join } = require('path');
const { Sequelize } = require('sequelize');

async function runMigrations() {
  try {
    // First connect without specifying database name to create it
    const tempDb = new Sequelize(
      'information_schema', // Connect to default mysql database
      process.env.DB_USER || 'root',
      process.env.DB_PASSWORD || 'root',
      {
        host: process.env.DB_HOST || 'localhost',
        dialect: 'mysql',
        port: process.env.DB_PORT || 3306,
        logging: false
      }
    );

    // Try to connect and create database if it doesn't exist
    try {
      await tempDb.authenticate();
      console.log('Connected to MySQL server');
      
      // Create database if it doesn't exist
      await tempDb.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'asisten_keuangan'}\``);
      console.log(`Database ${process.env.DB_NAME || 'asisten_keuangan'} created or already exists`);
    } catch (error) {
      console.error('Error connecting to MySQL server:', error.message);
      throw error;
    } finally {
      await tempDb.close();
    }

    // Now connect to the actual database
    const db = require('./config/db');
    await db.authenticate();
    console.log('Connected to MySQL database');

    // Read migration files
    const migrationDir = join(__dirname, 'migrations');
    const files = await readdir(migrationDir);
    const migrationFiles = files
      .filter(file => file.endsWith('.js') && file.startsWith('00'))
      .sort();

    console.log(`Found ${migrationFiles.length} migration files`);

    // Create migrations table if it doesn't exist
    await db.query(`
      CREATE TABLE IF NOT EXISTS migrations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Check which migrations have already been executed
    const [existingMigrations] = await db.query('SELECT name FROM migrations');

    for (const file of migrationFiles) {
      const migrationAlreadyExecuted = existingMigrations.some(m => m.name === file);
      
      if (migrationAlreadyExecuted) {
        console.log(`Skipping ${file} - already executed`);
        continue;
      }

      console.log(`Executing migration: ${file}`);
      const migrationPath = join(migrationDir, file);
      const migration = require(migrationPath);

      try {
        await migration.up(db.getQueryInterface(), db);
        
        // Record that migration was executed
        await db.query('INSERT INTO migrations (name) VALUES (?)', {
          replacements: [file]
        });
        
        console.log(`✓ Migration ${file} executed successfully`);
      } catch (error) {
        console.error(`✗ Failed to execute migration ${file}:`, error.message);
        throw error;
      }
    }

    console.log('All migrations completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

// Run migrations
runMigrations();