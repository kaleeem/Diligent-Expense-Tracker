import { v4 as uuidv4 } from 'uuid';
import { expenseRepository } from '../repositories/expense.repository';
import type { Expense } from '../models/expense.model';
import type { ExpenseCategory } from '../constants/categories';
import type { CreateExpenseInput } from '../validators/expense.validator';

// ── Expense summary shape ─────────────────────────────────────────────────────

/** Return type for {@link getExpenseSummary}. */
export interface ExpenseSummary {
  /** Sum of all expense amounts. */
  totalExpenses: number;
  /** Total number of expense records. */
  totalCount: number;
  /**
   * Per-category totals keyed by category name.
   * Only categories that have at least one expense appear here.
   */
  categoryBreakdown: Record<string, number>;
}

// ── Service methods ───────────────────────────────────────────────────────────

/**
 * Creates a new expense record.
 *
 * Generates a UUID v4 for `id` and an ISO timestamp for `createdAt`,
 * then delegates persistence to the repository.
 *
 * @param input - Validated client payload (no `id` or `createdAt`).
 * @returns The fully-formed, persisted `Expense`.
 */
export async function createExpense(input: CreateExpenseInput): Promise<Expense> {
  const expense: Expense = {
    id: uuidv4(),
    title: input.title,
    amount: input.amount,
    category: input.category,
    date: input.date,
    notes: input.notes,
    createdAt: new Date().toISOString(),
  };

  return expenseRepository.create(expense);
}

/**
 * Returns every expense in the data store, in insertion order.
 *
 * @returns Array of all expenses (may be empty).
 */
export async function getAllExpenses(): Promise<Expense[]> {
  return expenseRepository.getAll();
}

/**
 * Returns expenses that belong to the specified category.
 *
 * Filtering is performed in the service layer (not the repository)
 * so the repository stays a pure I/O layer.
 *
 * @param category - One of the predefined {@link ExpenseCategory} values.
 * @returns Filtered array (may be empty if no matching records exist).
 */
export async function getExpensesByCategory(category: ExpenseCategory): Promise<Expense[]> {
  const all = await expenseRepository.getAll();
  return all.filter((e) => e.category === category);
}

/**
 * Deletes an expense by ID.
 *
 * @param id - UUID of the expense to remove.
 * @returns `true` when the expense was found and deleted, `false` when not found.
 */
export async function deleteExpense(id: string): Promise<boolean> {
  return expenseRepository.remove(id);
}

/**
 * Computes an aggregate summary across all stored expenses.
 *
 * - `totalExpenses` — sum of every `amount` value, rounded to 2 decimal places.
 * - `totalCount` — number of expense records.
 * - `categoryBreakdown` — per-category sum, also rounded to 2 decimal places.
 *
 * @returns Summary object; all monetary values are rounded to 2 decimal places.
 */
export async function getExpenseSummary(): Promise<ExpenseSummary> {
  const all = await expenseRepository.getAll();

  const categoryBreakdown: Record<string, number> = {};

  let runningTotal = 0;

  for (const expense of all) {
    runningTotal += expense.amount;
    categoryBreakdown[expense.category] =
      (categoryBreakdown[expense.category] ?? 0) + expense.amount;
  }

  // Round all monetary values to 2 decimal places to avoid floating-point noise
  const rounded = (n: number): number => Math.round(n * 100) / 100;

  return {
    totalExpenses: rounded(runningTotal),
    totalCount: all.length,
    categoryBreakdown: Object.fromEntries(
      Object.entries(categoryBreakdown).map(([cat, total]) => [cat, rounded(total)]),
    ),
  };
}
