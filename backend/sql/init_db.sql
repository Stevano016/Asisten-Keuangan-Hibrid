-- MySQL Database Initialization Script for Asisten Keuangan
-- This script creates the database and required tables

-- Create the database if it doesn't exist
CREATE DATABASE IF NOT EXISTS asisten_keuangan;

-- Use the database
USE asisten_keuangan;

-- Create Users table
CREATE TABLE IF NOT EXISTS Users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  dateOfBirth DATE,
  phoneNumber VARCHAR(20),
  profilePicture VARCHAR(500),
  isActive BOOLEAN DEFAULT TRUE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_users_email (email)
);

-- Create Transactions table
CREATE TABLE IF NOT EXISTS Transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  description VARCHAR(500) NOT NULL,
  amount DECIMAL(15, 2) NOT NULL,
  type ENUM('income', 'expense') NOT NULL,
  category VARCHAR(100) NOT NULL,
  date DATE NOT NULL,
  account VARCHAR(100) NOT NULL,
  notes TEXT,
  isRecurring BOOLEAN DEFAULT FALSE,
  status ENUM('pending', 'completed', 'cancelled') DEFAULT 'completed',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES Users(id) ON DELETE CASCADE,
  INDEX idx_transactions_user_id (userId),
  INDEX idx_transactions_date (date),
  INDEX idx_transactions_type (type),
  INDEX idx_transactions_category (category)
);

-- Create FinancialGoals table
CREATE TABLE IF NOT EXISTS FinancialGoals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  targetAmount DECIMAL(15, 2) NOT NULL,
  currentAmount DECIMAL(15, 2) DEFAULT 0,
  deadline DATE NOT NULL,
  startDate DATE DEFAULT (CURRENT_TIMESTAMP),
  status ENUM('active', 'completed', 'cancelled') DEFAULT 'active',
  category VARCHAR(100),
  notes TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES Users(id) ON DELETE CASCADE,
  INDEX idx_financial_goals_user_id (userId),
  INDEX idx_financial_goals_status (status),
  INDEX idx_financial_goals_deadline (deadline)
);

-- Create migrations table to track executed migrations
CREATE TABLE IF NOT EXISTS migrations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create a sample user for testing (comment out in production)
-- INSERT INTO Users (name, email, password, createdAt, updatedAt) 
-- VALUES ('Test User', 'test@example.com', '$2a$10$8K1p/aWt64Yt36mY7mJ3su8.6egIuZdL/JYdY4PzMiZyZlL8FZa6K', NOW(), NOW());

-- Show created tables
SHOW TABLES;