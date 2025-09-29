# MySQL Database Setup for Asisten Keuangan

This document explains how to set up and run the MySQL database for the Asisten Keuangan application.

## Prerequisites

1. Install MySQL Server (version 5.7 or higher)
2. Start the MySQL service
3. Create a database user with appropriate permissions

## Database Configuration

The application uses the following environment variables for database connection:

- `DB_HOST`: Database host (default: localhost)
- `DB_USER`: Database username (default: root)
- `DB_PASSWORD`: Database password
- `DB_NAME`: Database name (default: asisten_keuangan)
- `DB_PORT`: Database port (default: 3306)

These are configured in the `.env` file in the backend directory.

## Setting Up MySQL

### Option 1: Using MySQL Command Line

1. Open MySQL command line as root:
   ```bash
   mysql -u root -p
   ```

2. Create the database:
   ```sql
   CREATE DATABASE asisten_keuangan;
   ```

3. Create a user and grant permissions:
   ```sql
   CREATE USER 'asisten_keuangan_user'@'localhost' IDENTIFIED BY 'your_secure_password';
   GRANT ALL PRIVILEGES ON asisten_keuangan.* TO 'asisten_keuangan_user'@'localhost';
   FLUSH PRIVILEGES;
   ```

4. Exit MySQL:
   ```sql
   EXIT;
   ```

### Option 2: Update .env file

Update the `.env` file in the backend directory with your MySQL credentials:

```env
DB_HOST=localhost
DB_USER=asisten_keuangan_user
DB_PASSWORD=your_secure_password
DB_NAME=asisten_keuangan
DB_PORT=3306
```

## Running Migrations

To create the database tables, run the migration script:

```bash
cd backend
npm run migrate
```

This will create the following tables:

1. `Users` - Stores user account information
2. `Transactions` - Stores financial transactions
3. `FinancialGoals` - Stores financial goals and targets

## Migration Files

The migration files are located in the `backend/migrations` directory:

- `001-create-users-table.js` - Creates the users table
- `002-create-transactions-table.js` - Creates the transactions table
- `003-create-financial-goals-table.js` - Creates the financial goals table

Each migration file contains:
- An `up` function to apply the migration
- A `down` function to revert the migration

## Alternative: Using Docker

If you have Docker installed, you can run MySQL with a single command:

```bash
docker run --name mysql-asisten-keuangan -e MYSQL_ROOT_PASSWORD=your_root_password -e MYSQL_DATABASE=asisten_keuangan -p 3306:3306 -d mysql:8.0
```

Then update your `.env` file to match the Docker container credentials.

## Troubleshooting

### Common Issues:

1. **Access denied error**: Ensure your MySQL credentials are correct in the `.env` file
2. **Connection refused**: Make sure the MySQL server is running
3. **Database does not exist**: Run the migration script to create the database tables

### Check MySQL Status:

On Windows:
```bash
net start mysql
```

On macOS/Linux:
```bash
sudo service mysql status
```

## Sample SQL Queries

Here are some example queries you can run on the created tables:

```sql
-- Get all users
SELECT * FROM Users;

-- Get all transactions for a specific user
SELECT * FROM Transactions WHERE userId = 1;

-- Get all active financial goals
SELECT * FROM FinancialGoals WHERE status = 'active';
```

## Database Schema

### Users Table
- id: INTEGER (Primary Key, Auto Increment)
- name: VARCHAR(255)
- email: VARCHAR(255) (Unique)
- password: VARCHAR(255)
- dateOfBirth: DATE
- phoneNumber: VARCHAR(20)
- profilePicture: VARCHAR(500)
- isActive: BOOLEAN (Default: true)
- createdAt: DATE
- updatedAt: DATE

### Transactions Table
- id: INTEGER (Primary Key, Auto Increment)
- userId: INTEGER (Foreign Key to Users)
- description: VARCHAR(500)
- amount: DECIMAL(15,2)
- type: ENUM('income', 'expense')
- category: VARCHAR(100)
- date: DATE
- account: VARCHAR(100)
- notes: TEXT
- isRecurring: BOOLEAN (Default: false)
- status: ENUM('pending', 'completed', 'cancelled') (Default: 'completed')
- createdAt: DATE
- updatedAt: DATE

### FinancialGoals Table
- id: INTEGER (Primary Key, Auto Increment)
- userId: INTEGER (Foreign Key to Users)
- name: VARCHAR(255)
- description: TEXT
- targetAmount: DECIMAL(15,2)
- currentAmount: DECIMAL(15,2) (Default: 0)
- deadline: DATE
- startDate: DATE (Default: NOW)
- status: ENUM('active', 'completed', 'cancelled') (Default: 'active')
- category: VARCHAR(100)
- notes: TEXT
- createdAt: DATE
- updatedAt: DATE