# API Services Directory

This directory contains all the API service files organized by their function:

## Base Configuration
- `base.js` - Contains the base axios instance with interceptors for authentication and error handling

## API Service Files
- `userAPI.js` - API functions for user-related operations (registration, login, profile management)
- `transactionAPI.js` - API functions for transaction operations (CRUD operations, summaries)
- `financialGoalAPI.js` - API functions for financial goal operations (CRUD operations, summaries)
- `reportAPI.js` - API functions for report operations (transaction reports, financial goal reports)
- `dashboardAPI.js` - API functions for dashboard data (summary, charts, recommendations)

## Index Export
- `index.js` - Exports all API services for easy importing in components

## Usage
To use the API services in a component, import them like this:
```javascript
import { userAPI, transactionAPI, financialGoalAPI, reportAPI } from '../api';
```

Or import individual services:
```javascript
import { transactionAPI } from '../api/transactionAPI';
```

The base configuration includes:
- Automatic JWT token inclusion in requests
- Automatic logout on 401 (unauthorized) responses
- Proper base URL configuration from environment variables