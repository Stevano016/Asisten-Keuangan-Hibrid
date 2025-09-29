# API Endpoints Documentation

This file contains documentation for all API endpoints available in the Asisten Keuangan Hibrid backend.

## Authentication

### Register User
- **POST** `/api/users/register`
- Public endpoint
- Creates a new user account

### Login User
- **POST** `/api/users/login`
- Public endpoint
- Authenticates user and returns JWT token

## Protected Endpoints

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

### User Profile
- **GET** `/api/users/profile` - Get user profile
- **PUT** `/api/users/profile` - Update user profile

### Accounts
- **GET** `/api/accounts` - Get all user accounts
- **POST** `/api/accounts` - Create new account
- **GET** `/api/accounts/:id` - Get specific account
- **PUT** `/api/accounts/:id` - Update specific account
- **DELETE** `/api/accounts/:id` - Delete specific account
- **PUT** `/api/accounts/:id/toggle-status` - Toggle account active status

### Transactions
- **GET** `/api/transactions` - Get all user transactions with optional filters
- **POST** `/api/transactions` - Create new transaction
- **GET** `/api/transactions/:id` - Get specific transaction
- **PUT** `/api/transactions/:id` - Update specific transaction
- **DELETE** `/api/transactions/:id` - Delete specific transaction
- **GET** `/api/transactions/summary` - Get transaction summary

### Financial Goals
- **GET** `/api/financial-goals` - Get all user financial goals
- **POST** `/api/financial-goals` - Create new financial goal
- **GET** `/api/financial-goals/:id` - Get specific financial goal
- **PUT** `/api/financial-goals/:id` - Update specific financial goal
- **DELETE** `/api/financial-goals/:id` - Delete specific financial goal
- **GET** `/api/financial-goals/summary` - Get financial goals summary

### Dashboard
- **GET** `/api/dashboard/summary` - Get comprehensive dashboard summary
- **GET** `/api/dashboard/charts` - Get data for dashboard charts
- **GET** `/api/dashboard/recommendations` - Get personalized financial recommendations

### Reports
- **GET** `/api/reports/transactions` - Get transaction report
- **GET** `/api/reports/financial-goals` - Get financial goals report

## Data Models

### User
- id (INTEGER, PRIMARY KEY, AUTO_INCREMENT)
- name (STRING(255))
- email (STRING(255), UNIQUE)
- password (STRING(255))
- dateOfBirth (DATE)
- phoneNumber (STRING(20))
- profilePicture (STRING(500))
- isActive (BOOLEAN)

### Account
- id (INTEGER, PRIMARY KEY, AUTO_INCREMENT)
- userId (INTEGER, REFERENCES Users.id)
- name (STRING(100))
- type (ENUM: cash, bank, digital_wallet)
- balance (DECIMAL(15,2))
- isActive (BOOLEAN)

### Transaction
- id (INTEGER, PRIMARY KEY, AUTO_INCREMENT)
- userId (INTEGER, REFERENCES Users.id)
- description (STRING(500))
- amount (DECIMAL(15,2))
- type (ENUM: income, expense)
- category (STRING(100))
- date (DATE)
- account (STRING(100))
- notes (TEXT)
- isRecurring (BOOLEAN)
- status (ENUM: pending, completed, cancelled)

### FinancialGoal
- id (INTEGER, PRIMARY KEY, AUTO_INCREMENT)
- userId (INTEGER, REFERENCES Users.id)
- name (STRING(255))
- description (TEXT)
- targetAmount (DECIMAL(15,2))
- currentAmount (DECIMAL(15,2))
- deadline (DATE)
- startDate (DATE)
- status (ENUM: active, completed, cancelled)
- category (STRING(100))
- notes (TEXT)