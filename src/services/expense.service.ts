import { v4 as uuidv4 } from 'uuid';
import { expenseRepository } from '../repositories/expense.repository';
import type { CreateExpenseInput } from '../validators/expense.validator';
import type { ExpenseCategory } from '../constants/categories';
import type { Expense } from '../models/expense.model';

/**
 * Creates a new expense record in the data store.
 * Generates the server-side fields (`id` and `createdAt`).
 *
 * @param input - The validated request payload.
 * @returns The fully constructed and persisted expense.
 */
export async function createExpense(input: CreateExpenseInput): Promise<Expense> {
  const newExpense: Expense = {
    ...input,
    id: uuidv4(),
    createdAt: new Date().toISOString(),
  };

  return expenseRepository.create(newExpense);
}

/**
 * Retrieves all stored expenses.
 *
 * @returns An array of all expenses.
 */
export async function getAllExpenses(): Promise<Expense[]> {
  return expenseRepository.getAll();
}

/**
 * Retrieves expenses filtered by a specific category.
 *
 * @param category - The category to filter by.
 * @returns An array of matching expenses.
 */
export async function getExpensesByCategory(category: ExpenseCategory): Promise<Expense[]> {
  const expenses = await expenseRepository.getAll();
  return expenses.filter((e) => e.category === category);
}

/**
 * Deletes an expense by its ID.
 *
 * @param id - The UUID of the expense to remove.
 * @returns `true` if the expense was found and removed, `false` otherwise.
 */
export async function deleteExpense(id: string): Promise<boolean> {
  return expenseRepository.remove(id);
}

/**
 * Aggregates all expenses into a summary report.
 * Provides the total amount, total count, and a breakdown of amounts per category.
 *
 * @returns The aggregate summary.
 */
export async function getExpenseSummary() {
  const expenses = await expenseRepository.getAll();

  let totalAmount = 0;
  const categoryBreakdown: Record<string, number> = {};

  for (const expense of expenses) {
    totalAmount += expense.amount;
    
    if (!categoryBreakdown[expense.category]) {
      categoryBreakdown[expense.category] = 0;
    }
    categoryBreakdown[expense.category] += expense.amount;
  }
return {
  totalExpenses: totalAmount,
  totalCount: expenses.length,
  categoryBreakdown,
};
}
