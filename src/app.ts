import 'dotenv/config';
import path from 'path';
import express, { type Request, type Response, type NextFunction } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';
import { SWAGGER_UI_OPTIONS } from './config/swagger-theme';
import expenseRouter from './routes/expense.routes';
import aiInsightsRouter from './routes/ai-insights.routes';

const app = express();

// ── API versioning ────────────────────────────────────────────────────────────
/** Base path for all versioned API routes, e.g. /api/v1 */
export const API_PREFIX = `/api/${process.env.API_VERSION ?? 'v1'}`;

// ── Security & utility middleware ─────────────────────────────────────────────
app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN ?? '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  }),
);
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Static assets (swagger portal JS, etc.) ─────────────────────────────────
// Served at / so /swagger-portal.js is same-origin — allowed by Helmet's CSP.
app.use(express.static(path.join(process.cwd(), 'public')));

// ── Swagger docs ──────────────────────────────────────────────────────────────
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, SWAGGER_UI_OPTIONS));
/** Expose the raw OpenAPI JSON spec (useful for tooling / spec validation). */
app.get('/api-docs.json', (_req: Request, res: Response) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerSpec);
});

// ── Health / root route ───────────────────────────────────────────────────────
/**
 * @openapi
 * /:
 *   get:
 *     tags:
 *       - Health
 *     summary: Health check
 *     description: |
 *       Lightweight liveness probe. Use this endpoint to confirm the server
 *       is reachable before making API calls.
 *     responses:
 *       200:
 *         description: Server is running.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *                 - message
 *               properties:
 *                 message:
 *                   type: string
 *             example:
 *               message: Expense Tracker API is running.
 */
app.get('/', (_req: Request, res: Response) => {
  res.status(200).json({ message: 'Expense Tracker API is running.' });
});

// ── Versioned API routes ─────────────────────────────────────────────────────
// AI insights is mounted before the general expense router so the more
// specific path /expenses/ai-insights is resolved first.
app.use(`${API_PREFIX}/expenses/ai-insights`, aiInsightsRouter);
app.use(`${API_PREFIX}/expenses`, expenseRouter);

// ── 404 handler ───────────────────────────────────────────────────────────────
app.use((_req: Request, res: Response) => {
  res.status(404).json({ message: 'Route not found.' });
});

// ── Global error handler ──────────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error.' });
});

export default app;
