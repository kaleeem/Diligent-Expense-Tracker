import type { Request, Response, NextFunction } from 'express';
import * as expenseService from '../services/expense.service';
import type { CreateExpenseInput } from '../validators/expense.validator';
import type { ExpenseCategory } from '../constants/categories';
import { MESSAGES } from '../constants/messages';
import {
  HTTP_OK,
  HTTP_CREATED,
  HTTP_NOT_FOUND,
} from '../constants/httpStatus';

// ── Controller methods ────────────────────────────────────────────────────────

/**
 * POST /api/v1/expenses
 *
 * Creates a new expense. Expects a pre-validated body of type
 * {@link CreateExpenseInput} — validation is handled by middleware
 * before this handler is called.
 */
export async function createExpense(
  req: Request<object, object, CreateExpenseInput>,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const created = await expenseService.createExpense(req.body);

    res.status(HTTP_CREATED).json({
      success: true,
      message: MESSAGES.expense.created,
      data: created,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/v1/expenses
 *
 * Returns every expense in the data store.
 */
export async function getAllExpenses(
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const expenses = await expenseService.getAllExpenses();

    res.status(HTTP_OK).json({
      success: true,
      message: MESSAGES.expense.fetched,
      data: expenses,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/v1/expenses?category=Food
 *
 * Returns expenses that belong to the category supplied via the
 * `category` query parameter. When `category` is absent this handler
 * is not called — the router dispatches to {@link getAllExpenses} instead.
 * The category value is assumed to be valid at this point; validation
 * is performed upstream in the request-validation middleware.
 */
export async function getExpensesByCategory(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    // The router only calls this handler when req.query.category is defined.
    // Casting to string is safe: Express parses simple query values as strings.
    const category = req.query.category as ExpenseCategory;

    const filtered = await expenseService.getExpensesByCategory(category);

    res.status(HTTP_OK).json({
      success: true,
      message: MESSAGES.expense.fetched,
      data: filtered,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/v1/expenses/:id
 *
 * Removes an expense by its UUID.
 * Returns 404 when the ID does not match any stored record.
 */
export async function deleteExpense(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    // Normalise to lowercase + strip accidental whitespace so that
    // upper-case UUIDs (valid per RFC 4122) still match stored records,
    // which are always lowercase as produced by uuidv4().
    const id = req.params.id.trim().toLowerCase();
    const deleted = await expenseService.deleteExpense(id);

    if (!deleted) {
      res.status(HTTP_NOT_FOUND).json({
        success: false,
        message: MESSAGES.expense.notFound,
      });
      return;
    }

    res.status(HTTP_OK).json({
      success: true,
      message: MESSAGES.expense.deleted,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/v1/expenses/summary
 *
 * Returns an aggregate summary: total amount, total count and a
 * per-category breakdown of amounts.
 */
export async function getExpenseSummary(
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const summary = await expenseService.getExpenseSummary();

    res.status(HTTP_OK).json({
      success: true,
      message: MESSAGES.summary.fetched,
      data: summary,
    });
  } catch (error) {
    next(error);
  }
}
