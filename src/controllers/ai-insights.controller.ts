import type { Request, Response, NextFunction } from 'express';
import {
  generateAiInsights,
  NoExpensesError,
  GeminiError,
} from '../services/ai-insights.service';
import { MESSAGES } from '../constants/messages';
import {
  HTTP_OK,
  HTTP_BAD_REQUEST,
  HTTP_INTERNAL_SERVER_ERROR,
} from '../constants/httpStatus';

/**
 * POST /api/v1/expenses/ai-insights
 *
 * Runs the full AI insights pipeline and returns programmatic analytics
 * alongside Gemini-generated observations and recommendations.
 *
 * Error mapping:
 *   - {@link NoExpensesError} → 400 Bad Request
 *   - {@link GeminiError}     → 500 Internal Server Error
 *   - Unexpected errors       → forwarded to the global error handler
 */
export async function generateInsights(
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = await generateAiInsights();

    res.status(HTTP_OK).json({
      success: true,
      message: MESSAGES.ai.generated,
      data: result,
    });
  } catch (error) {
    if (error instanceof NoExpensesError) {
      res.status(HTTP_BAD_REQUEST).json({
        success: false,
        message: error.message,
      });
      return;
    }

    if (error instanceof GeminiError) {
      res.status(HTTP_INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
      return;
    }

    // Unexpected errors (e.g. file I/O failure) → global error handler
    next(error);
  }
}
