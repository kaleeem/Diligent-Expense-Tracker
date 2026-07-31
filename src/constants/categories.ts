/**
 * Supported expense categories.
 * These categories are intentionally kept concise for
 * easier validation, reporting, and AI insights.
 */

export const EXPENSE_CATEGORIES = [
  'Food',
  'Travel',
  'Shopping',
  'Bills',
  'Entertainment',
  'Health',
  'Education',
  'Other',
] as const;

/**
 * Strongly typed Expense Category.
 */
export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

/**
 * Default category assigned when no category is provided.
 */
export const DEFAULT_CATEGORY: ExpenseCategory = 'Other';