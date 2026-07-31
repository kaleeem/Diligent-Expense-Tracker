import type { Request, Response, NextFunction } from 'express';
import type { ZodTypeAny } from 'zod';
import { MESSAGES } from '../constants/messages';
import { HTTP_BAD_REQUEST } from '../constants/httpStatus';

/**
 * Factory that returns an Express middleware which validates `req.body`
 * against the supplied Zod schema.
 *
 * On success the body is replaced with the **parsed** (and transformed)
 * result so downstream handlers — e.g. trimmed strings — receive clean data.
 *
 * On failure a structured 400 response is returned immediately and
 * `next()` is never called; no error is thrown.
 *
 * @param schema - Any Zod schema (`ZodObject`, `ZodEffects`, etc.).
 * @returns Express `RequestHandler` middleware.
 *
 * @example
 * router.post('/', validate(createExpenseSchema), expenseController.createExpense);
 */
export function validate(schema: ZodTypeAny) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      // Map Zod v4 issues → { field, message } pairs.
      // issue.path is a (string | number)[] — join nested paths with "."
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.length > 0 ? issue.path.join('.') : 'body',
        message: issue.message,
      }));

      res.status(HTTP_BAD_REQUEST).json({
        success: false,
        message: MESSAGES.validation.failed,
        errors,
      });

      return; // prevent next() from being called
    }

    // Replace req.body with the parsed result so trimmed / coerced
    // values are available to downstream handlers.
    req.body = result.data as unknown;
    next();
  };
}
