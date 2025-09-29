# Dashboard API Endpoints

Dashboard endpoints provide aggregated data for the main dashboard view, combining information from multiple sources like transactions, accounts, and financial goals.

## Base URL
All dashboard endpoints are prefixed with `/api/dashboard`

## Authentication
All endpoints require a valid JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Endpoints

### GET /api/dashboard/summary
Get comprehensive dashboard summary including account balances, transaction summaries, financial goals, and pending items.

**Response:**
```json
{
  "success": true,
  "data": {
    "summary": {
      "totalBalance": 15000000,
      "projectedBalance": 18000000,
      "monthlyIncome": 8000000,
      "monthlyExpense": 5000000,
      "monthlyBalance": 3000000,
      "savingsRate": 37.5,
      "topExpenseCategory": {
        "category": "Food",
        "amount": 2000000
      },
      "totalGoals": 5,
      "activeGoals": 3,
      "completedGoals": 2,
      "progressPercentage": 65.43,
      "pendingTransactions": 1,
      "dueGoals": 2
    },
    "recentTransactions": [...],
    "accounts": [...],
    "financialGoals": [...],
    "dueFinancialGoals": [...]
  }
}
```

### GET /api/dashboard/charts
Get data for dashboard charts including monthly income/expense trends and category breakdown.

**Response:**
```json
{
  "success": true,
  "data": {
    "monthlyData": [
      {
        "month": "Sep 2025",
        "income": 8000000,
        "expense": 5000000,
        "net": 3000000
      }
    ],
    "categoryBreakdown": [
      {
        "category": "Food",
        "income": 0,
        "expense": 2000000,
        "net": -2000000,
        "percentage": 40.0
      }
    ]
  }
}
```

### GET /api/dashboard/recommendations
Get personalized financial recommendations based on spending patterns and financial goals.

**Response:**
```json
{
  "success": true,
  "data": {
    "recommendations": [
      {
        "type": "warning",
        "title": "High Spending in Food",
        "description": "You're spending over 40% of your budget on Food. Consider reviewing this expense category.",
        "priority": "medium"
      }
    ]
  }
}
```

## Error Responses
All endpoints return consistent error responses:
```json
{
  "success": false,
  "message": "Error message details"
}
```