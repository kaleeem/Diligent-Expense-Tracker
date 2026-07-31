import 'dotenv/config';
import app from './app';

const PORT = parseInt(process.env.PORT ?? '3000', 10);
const NODE_ENV = process.env.NODE_ENV ?? 'development';

const server = app.listen(PORT, () => {
  console.info(`✅ Expense Tracker API is running`);
  console.info(`   Environment : ${NODE_ENV}`);
  console.info(`   Server      : http://localhost:${PORT}`);
  console.info(`   Swagger     : http://localhost:${PORT}/api-docs`);
});

// ── Graceful shutdown ─────────────────────────────────────────────────────────
const shutdown = (signal: string): void => {
  console.info(`\n${signal} received — shutting down gracefully…`);
  server.close(() => {
    console.info('HTTP server closed.');
    process.exit(0);
  });
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

export default server;
