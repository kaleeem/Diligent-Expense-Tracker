# Smart Expense Tracker API

> Software Engineering Apprenticeship Assignment

---

## Overview

_This section will be completed before submission._

A RESTful API for tracking personal expenses built with **Node.js**, **Express**, and **TypeScript**. It uses a JSON flat-file for storage and follows a layered Controller → Service → Repository architecture.

---

## Getting Started

_Full setup instructions will be added before submission._

```bash
# Install dependencies
npm install

# Copy environment file and configure
cp .env.example .env

# Start development server
npm run dev
```

---

## API Endpoints

_A full endpoint reference will be added before submission._

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | Health check |
| GET | `/api-docs` | Swagger UI |

---

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start with hot-reload (nodemon + ts-node) |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled production build |
| `npm test` | Run Jest test suite with coverage |
| `npm run lint` | Lint with ESLint |
| `npm run format` | Format with Prettier |

---

## Project Structure

_Will be expanded before submission._

```
src/
  config/         Swagger and environment configuration
  constants/      Shared enums and string constants
  types/          Shared TypeScript interfaces
  controllers/    Request handlers
  routes/         Express routers
  services/       Business logic
  repositories/   Data access layer (JSON file)
  middleware/      Express middleware
  validators/     Zod validation schemas
  models/         TypeScript type definitions
  utils/          Shared utility functions
  app.ts          Express application setup
  server.ts       HTTP server entry point
```
