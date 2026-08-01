import { GoogleGenAI } from '@google/genai';
import { expenseRepository } from '../repositories/expense.repository';
import type { Expense } from '../models/expense.model';

// ── Custom error types ────────────────────────────────────────────────────────

/** Thrown when the data store has no expenses to analyse. */
export class NoExpensesError extends Error {
  constructor() {
    super('No expenses available to analyze.');
    this.name = 'NoExpensesError';
  }
}

/** Thrown when the Gemini API call or response parsing fails. */
export class GeminiError extends Error {
  /** Underlying error for debugging — explicitly typed for ES2020 compat. */
  readonly cause?: Error;

  constructor(cause?: unknown) {
    // In development expose the root cause so the developer can diagnose
    // without hunting through terminal logs.  In production keep it generic.
    const isDev = process.env.NODE_ENV !== 'production';
    const causeMsg =
      cause instanceof Error
        ? cause.message
        : typeof cause === 'string'
          ? cause
          : '';
    const message =
      isDev && causeMsg
        ? `Gemini API Error: ${causeMsg}`
        : 'Failed to generate AI insights.';

    super(message);
    this.name = 'GeminiError';
    if (cause instanceof Error) {
      this.cause = cause;
    }
  }
}

// ── Data shapes ───────────────────────────────────────────────────────────────

/** Per-category amount + share of total spend. */
export interface CategoryBreakdown {
  amount: number;
  percentage: number;
}

/** All programmatically-computed statistics sent to the response and Gemini. */
export interface AnalyticsResult {
  totalSpent: number;
  transactionCount: number;
  averageExpense: number;
  topCategory: string;
  largestExpense: Expense;
  categoryBreakdown: Record<string, CategoryBreakdown>;
}

/** Structured insights returned by Gemini. */
export interface AiInsights {
  observations: string[];
  recommendations: string[];
}

/** Combined result returned to the controller. */
export interface AiInsightsResult {
  analytics: AnalyticsResult;
  aiInsights: AiInsights;
}

// ── Pure analytics computation ────────────────────────────────────────────────

/**
 * Derives every required statistic from a non-empty expense array.
 * Completely deterministic — no AI involvement.
 *
 * @param expenses - Must contain at least one element.
 */
export function computeAnalytics(expenses: Expense[]): AnalyticsResult {
  const round = (n: number): number => Math.round(n * 100) / 100;

  // ── Totals ───────────────────────────────────────────────────────────────
  const totalSpent = round(expenses.reduce((sum, e) => sum + e.amount, 0));
  const transactionCount = expenses.length;
  const averageExpense = round(totalSpent / transactionCount);

  // ── Largest single expense ────────────────────────────────────────────────
  const largestExpense = expenses.reduce((max, e) =>
    e.amount > max.amount ? e : max,
  );

  // ── Per-category aggregation ──────────────────────────────────────────────
  const categoryTotals: Record<string, number> = {};
  for (const expense of expenses) {
    categoryTotals[expense.category] =
      (categoryTotals[expense.category] ?? 0) + expense.amount;
  }

  // Category with the highest cumulative spend
  const topCategory = Object.entries(categoryTotals).reduce(
    (best, [cat, total]) => (total > best[1] ? [cat, total] : best),
    ['', -Infinity] as [string, number],
  )[0];

  // Final breakdown: rounded amount + percentage of total spend
  const categoryBreakdown: Record<string, CategoryBreakdown> = {};
  for (const [cat, total] of Object.entries(categoryTotals)) {
    categoryBreakdown[cat] = {
      amount: round(total),
      percentage: round((total / totalSpent) * 100),
    };
  }

  return {
    totalSpent,
    transactionCount,
    averageExpense,
    topCategory,
    largestExpense,
    categoryBreakdown,
  };
}

// ── Gemini integration ────────────────────────────────────────────────────────

/**
 * Sends the pre-computed analytics to Google Gemini and returns structured
 * spending insights.  Gemini is explicitly instructed only to interpret the
 * provided numbers — never to invent or recalculate them.
 *
 * @throws {GeminiError} On missing API key, network failure, or non-JSON response.
 */
async function callGemini(analytics: AnalyticsResult): Promise<AiInsights> {
  const apiKey = process.env.GEMINI_API_KEY;

  // ── Diagnostics ─────────────────────────────────────────────────────────────
  console.log('\n--- Gemini Diagnostics ---');
  console.log(`API Key Loaded : ${apiKey ? 'Yes' : 'No'}`);
  if (apiKey) console.log(`Key Length     : ${apiKey.length}`);

  if (!apiKey) {
    const err = new Error('GEMINI_API_KEY is not set in the environment.');
    console.error('Gemini Error:', err);
    throw new GeminiError(err);
  }

  const genAI = new GoogleGenAI({ apiKey });

  // ── Build prompt ─────────────────────────────────────────────────────────────
  const categoryLines = Object.entries(analytics.categoryBreakdown)
    .map(
      ([cat, { amount, percentage }]) =>
        `  - ${cat}: \u20b9${amount} (${percentage}% of total)`,
    )
    .join('\n');

  const prompt = `
You are a professional personal finance advisor.

You will receive pre-calculated spending statistics.

Never recalculate numbers.
Never invent values.
Your job is ONLY to interpret the provided data.

Return JSON ONLY in this exact format (no markdown, no extra text):
{
  "observations": [
    "...",
    "...",
    "..."
  ],
  "recommendations": [
    "...",
    "...",
    "..."
  ]
}

Rules:
- Maximum 3 observations
- Maximum 3 recommendations
- Keep each sentence short and impactful
- Friendly, professional tone
- Do not mention that you are an AI
- Never fabricate numbers

Pre-calculated statistics:
- Total spent: \u20b9${analytics.totalSpent}
- Number of transactions: ${analytics.transactionCount}
- Average expense: \u20b9${analytics.averageExpense}
- Top spending category: ${analytics.topCategory}
- Largest single expense: "${analytics.largestExpense.title}" (\u20b9${analytics.largestExpense.amount} \u2014 ${analytics.largestExpense.category})
- Spending by category:
${categoryLines}
`.trim();

  // ── Call Gemini ─────────────────────────────────────────────────────────────
  let rawText: string;
  const modelName = 'gemini-2.5-flash';

  try {
    console.log(`Model          : ${modelName}`);
    const response = await genAI.models.generateContent({
      model: modelName,
      contents: prompt,
    });
    
    // Fallback exactly to empty string if missing text format despite JSON directive
    rawText = response.text || '';
    console.log(`Model used     : ${modelName}`);
  } catch (apiErr) {
    console.error('Gemini Error:', apiErr);
    throw new GeminiError(apiErr);
  }

  // ── Log raw response before parsing ─────────────────────────────────────────
  console.log('Raw Gemini Response:');
  console.log(rawText);

  // Strip optional markdown code fences Gemini sometimes wraps around JSON
  const jsonText = rawText
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```\s*$/i, '')
    .trim();

  // ── Parse response ───────────────────────────────────────────────────────────
  try {
    return JSON.parse(jsonText) as AiInsights;
  } catch {
    const parseErr = new Error(
      `Gemini returned invalid JSON: "${jsonText.slice(0, 120)}"`,
    );
    console.error('Gemini Error:', parseErr);
    throw new GeminiError(parseErr);
  }
}

// ── Public orchestrator ───────────────────────────────────────────────────────

/**
 * Full AI insights pipeline:
 * 1. Fetches all expenses from the repository.
 * 2. Computes analytics programmatically (no AI).
 * 3. Sends the computed statistics to Gemini for interpretation.
 *
 * @throws {NoExpensesError} When the expense store is empty.
 * @throws {GeminiError}     When the Gemini call or JSON parsing fails.
 */
export async function generateAiInsights(): Promise<AiInsightsResult> {
  const expenses = await expenseRepository.getAll();

  if (expenses.length === 0) {
    throw new NoExpensesError();
  }

  const analytics = computeAnalytics(expenses);
  const aiInsights = await callGemini(analytics);

  return { analytics, aiInsights };
}
