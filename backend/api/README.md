# API Directory Structure

This directory contains all the API-related components organized by their function:

## Controllers
Contains all the controller functions that handle the business logic:

- `UserController.js` - Handles user authentication and profile management
- `TransactionController.js` - Handles transaction CRUD operations and summaries
- `FinancialGoalController.js` - Handles financial goal CRUD operations and summaries
- `DashboardController.js` - Handles dashboard data aggregation and summaries

## Models
Contains all the database models:

- `User.js` - User model for authentication and profile data
- `Transaction.js` - Transaction model for financial records
- `FinancialGoal.js` - Financial goal model for goal tracking

## Routes
Contains all the route definitions:

- `users.js` - Routes for user registration, login, and profile management
- `accounts.js` - Routes for account CRUD operations
- `transactions.js` - Routes for transaction CRUD operations
- `financial-goals.js` - Routes for financial goal CRUD operations
- `dashboard.js` - Routes for dashboard data and summaries
- `reports.js` - Routes for various reports and summaries

## Usage
All components in this directory are referenced from the main server.js file with proper relative paths to maintain the organized structure.