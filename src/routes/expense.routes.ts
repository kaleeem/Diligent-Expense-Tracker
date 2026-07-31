import { Router } from 'express';
import type { Request, Response, NextFunction } from 'express';
import * as expenseController from '../controllers/expense.controller';
import { validate } from '../middleware/validate.middleware';
import { createExpenseSchema } from '../validators/expense.validator';

const router = Router();

// ── POST /expenses ────────────────────────────────────────────────────────────

/**
 * @openapi
 * /api/v1/expenses:
 *   post:
 *     tags:
 *       - Expenses
 *     summary: Create an expense
 *     description: |
 *       Records a new expense. The `id` and `createdAt` fields are generated
 *       server-side and must **not** be included in the request body.
 *
 *       All fields are validated before the record is stored.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateExpenseRequest'
 *           example:
 *             title: Netflix Subscription
 *             amount: 499
 *             category: Entertainment
 *             date: "2026-08-01"
 *             notes: Monthly subscription
 *     responses:
 *       201:
 *         description: Expense created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiSuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Expense'
 *             example:
 *               success: true
 *               message: Expense created successfully.
 *               data:
 *                 id: a1b2c3d4-e5f6-7890-ab12-cd34ef567890
 *                 title: Netflix Subscription
 *                 amount: 499
 *                 category: Entertainment
 *                 date: "2026-08-01"
 *                 notes: Monthly subscription
 *                 createdAt: "2026-08-01T18:44:00.000Z"
 *       400:
 *         description: Validation failed — one or more fields are invalid.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ValidationError'
 *             example:
 *               success: false
 *               message: Validation failed. Please check your input.
 *               errors:
 *                 - field: title
 *                   message: Title must be at least 3 characters.
 *                 - field: amount
 *                   message: Amount must be greater than zero.
 *                 - field: category
 *                   message: The provided category is not valid.
 */
router.post('/', validate(createExpenseSchema), expenseController.createExpense);

// ── GET /expenses  &  GET /expenses?category=<value> ─────────────────────────

/**
 * @openapi
 * /api/v1/expenses:
 *   get:
 *     tags:
 *       - Expenses
 *     summary: List expenses
 *     description: |
 *       Returns all stored expenses. Optionally filter by category using the
 *       `category` query parameter.
 *
 *       When `category` is omitted every expense is returned.
 *       When `category` is provided only matching records are returned.
 *     parameters:
 *       - in: query
 *         name: category
 *         required: false
 *         schema:
 *           type: string
 *           enum:
 *             - Food
 *             - Travel
 *             - Shopping
 *             - Bills
 *             - Entertainment
 *             - Health
 *             - Education
 *             - Other
 *         description: Filter results to this expense category.
 *         example: Entertainment
 *     responses:
 *       200:
 *         description: Expenses retrieved successfully.
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiSuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Expense'
 *             example:
 *               success: true
 *               message: Expenses retrieved successfully.
 *               data:
 *                 - id: a1b2c3d4-e5f6-7890-ab12-cd34ef567890
 *                   title: Netflix Subscription
 *                   amount: 499
 *                   category: Entertainment
 *                   date: "2026-08-01"
 *                   notes: Monthly subscription
 *                   createdAt: "2026-08-01T18:44:00.000Z"
 *                 - id: b2c3d4e5-f6a7-8901-bc23-de45fa678901
 *                   title: Grab to Work
 *                   amount: 120
 *                   category: Travel
 *                   date: "2026-07-30"
 *                   createdAt: "2026-07-30T08:15:00.000Z"
 */
router.get(
  '/',
  (req: Request, res: Response, next: NextFunction): void => {
    if (req.query.category !== undefined) {
      expenseController.getExpensesByCategory(req, res, next);
    } else {
      expenseController.getAllExpenses(req, res, next);
    }
  },
);

// ── GET /expenses/summary ─────────────────────────────────────────────────────

/**
 * @openapi
 * /api/v1/expenses/summary:
 *   get:
 *     tags:
 *       - Analytics
 *     summary: Expense summary
 *     description: |
 *       Returns aggregate analytics across all stored expenses:
 *
 *       - **Total Expenses** — sum of all amounts (rounded to 2 decimal places)
 *       - **Total Count** — number of expense records
 *       - **Category Breakdown** — per-category totals
 *
 *       Only categories with at least one expense appear in `categoryBreakdown`.
 *     responses:
 *       200:
 *         description: Summary retrieved successfully.
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiSuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/ExpenseSummary'
 *             example:
 *               success: true
 *               message: Expense summary retrieved successfully.
 *               data:
 *                 totalExpenses: 5400
 *                 totalCount: 12
 *                 categoryBreakdown:
 *                   Food: 1200
 *                   Travel: 2100
 *                   Bills: 900
 *                   Entertainment: 1200
 */
router.get('/summary', expenseController.getExpenseSummary);

// ── DELETE /expenses/:id ──────────────────────────────────────────────────────

/**
 * @openapi
 * /api/v1/expenses/{id}:
 *   delete:
 *     tags:
 *       - Expenses
 *     summary: Delete an expense
 *     description: |
 *       Permanently removes the expense identified by `id`.
 *
 *       Returns `404` when no expense with the given ID exists.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: UUID of the expense to delete.
 *         example: a1b2c3d4-e5f6-7890-ab12-cd34ef567890
 *     responses:
 *       200:
 *         description: Expense deleted successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiSuccessResponse'
 *             example:
 *               success: true
 *               message: Expense deleted successfully.
 *       404:
 *         description: No expense found with the provided ID.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiErrorResponse'
 *             example:
 *               success: false
 *               message: Expense not found.
 */
router.delete('/:id', expenseController.deleteExpense);

export default router;
