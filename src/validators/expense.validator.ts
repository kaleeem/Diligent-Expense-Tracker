import { z } from 'zod';
import { EXPENSE_CATEGORIES } from '../constants/categories';
import { MESSAGES } from '../constants/messages';

/**
 * Zod v4 schema for validating the request body when creating a new expense.
 *
 * `id` and `createdAt` are intentionally absent — they are generated
 * server-side and must never be supplied by the client.
 *
 * Zod v4 notes:
 * - `required_error` was removed; use `error` for all custom messages.
 * - `z.enum()` accepts a plain tuple — spread the const array to satisfy it.
 * - `z.string().date()` validates ISO 8601 date strings (YYYY-MM-DD).
 */
export const createExpenseSchema = z.object({
  title: z
    .string({ error: 'Title is required.' })
    .trim()
    .min(3, 'Title must be at least 3 characters.')
    .max(100, 'Title must not exceed 100 characters.'),

  amount: z
    .number({ error: 'Amount is required.' })
    .positive(MESSAGES.validation.invalidAmount),

  category: z.enum([...EXPENSE_CATEGORIES], {
    error: MESSAGES.validation.invalidCategory,
  }),

  date: z
    .string({ error: 'Date is required.' })
    .date(MESSAGES.validation.invalidDate),

  notes: z
    .string()
    .max(300, 'Notes must not exceed 300 characters.')
    .optional(),
});

/**
 * The TypeScript type inferred from `createExpenseSchema`.
 *
 * Use this as the typed body in the controller / service layer
 * after the request has passed Zod validation.
 */
export type CreateExpenseInput = z.infer<typeof createExpenseSchema>;
