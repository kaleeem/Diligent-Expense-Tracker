import { Router } from 'express';
import * as aiInsightsController from '../controllers/ai-insights.controller';

const router = Router();

// ── POST /expenses/ai-insights ────────────────────────────────────────────────

/**
 * @openapi
 * /api/v1/expenses/ai-insights:
 *   post:
 *     tags:
 *       - AI Insights
 *     summary: Generate AI spending insights
 *     description: |
 *       Generate AI-powered spending insights based on your stored expenses.
 *
 *       All monetary statistics (total spend, averages, category breakdowns, etc.)
 *       are computed programmatically by the server. The pre-calculated numbers are
 *       then sent to Google Gemini, which **only interprets** them — it never
 *       invents or recalculates figures.
 *
 *       Returns `400` when there are no stored expenses to analyse, and `500`
 *       when the Gemini API call fails.
 *     responses:
 *       200:
 *         description: AI insights generated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiSuccessResponse'
 *             example:
 *               success: true
 *               message: AI insights generated successfully.
 *               data:
 *                 analytics:
 *                   totalSpent: 3170
 *                   transactionCount: 6
 *                   averageExpense: 528.33
 *                   topCategory: Entertainment
 *                   largestExpense:
 *                     title: Netflix
 *                     amount: 499
 *                   categoryBreakdown:
 *                     Entertainment:
 *                       amount: 1299
 *                       percentage: 41
 *                 aiInsights:
 *                   observations:
 *                     - Entertainment is your highest spending category.
 *                     - Your average expense is relatively high.
 *                     - Most spending is concentrated in a few purchases.
 *                   recommendations:
 *                     - Set a monthly entertainment budget.
 *                     - Monitor recurring subscriptions.
 *                     - Track discretionary expenses weekly.
 *       400:
 *         description: No expenses found — add at least one expense before generating insights.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiErrorResponse'
 *             example:
 *               success: false
 *               message: No expenses available to analyze.
 *       500:
 *         description: Gemini API call failed or an unexpected server error occurred.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiErrorResponse'
 *             example:
 *               success: false
 *               message: Failed to generate AI insights.
 */
router.post('/', aiInsightsController.generateInsights);

export default router;
