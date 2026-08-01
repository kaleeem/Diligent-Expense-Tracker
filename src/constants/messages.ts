/**
 * Centralized application messages.
 * Keeping messages grouped improves readability and maintainability.
 */

export const MESSAGES = {
  general: {
    apiRunning: 'Expense Tracker API is running.',
    notFound: 'Route not found.',
    internalError: 'Internal server error.',
    invalidJson: 'Request body contains invalid JSON.',
  },

  expense: {
    created: 'Expense created successfully.',
    fetched: 'Expenses retrieved successfully.',
    fetchedOne: 'Expense retrieved successfully.',
    deleted: 'Expense deleted successfully.',
    notFound: 'Expense not found.',
  },

  validation: {
    failed: 'Validation failed. Please check your input.',
    invalidCategory: 'The provided category is not valid.',
    invalidId: 'The provided ID is not a valid UUID.',
    invalidAmount: 'Amount must be greater than zero.',
    invalidDate: 'Invalid date format.',
  },

  summary: {
    fetched: 'Expense summary retrieved successfully.',
    noExpenses: 'No expenses found.',
  },

  ai: {
    generated: 'AI insights generated successfully.',
    unavailable: 'AI insights are currently unavailable.',
    noExpenses: 'No expenses available to analyze.',
    geminiError: 'Failed to generate AI insights.',
  },
} as const;