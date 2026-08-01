![alt text](image.png)
# Smart Expense Tracker API

A production-oriented REST API for managing personal expenses with built-in spending analytics and AI-powered financial insights.

This project was developed as a Software Engineering assignment with an emphasis on clean architecture, maintainability, API design, validation, testing, documentation, and AI integration. Rather than focusing only on delivering working endpoints, the project demonstrates how production-ready backend services can be structured using modern engineering practices.

## Live Demo

This application is publicly deployed and can be explored immediately without local setup.

[Interactive Swagger Documentation](https://diligent-expense-tracker.onrender.com/)

**Note:**
- The project is hosted on a free Render instance.
- The service may go to sleep after periods of inactivity.
- Please allow approximately 30–60 seconds for the first request while the service wakes up.

---

## Features

### Expense Management

- Create new expenses
- Retrieve all expenses
- Filter expenses by category
- Delete expenses
- Request validation using Zod

### Analytics

- Total spending
- Total number of transactions
- Average expense
- Largest expense
- Category-wise spending breakdown

### AI Insights

The project integrates Google Gemini to provide personalized financial insights.

Important design decision:

- The backend performs **all financial calculations**.
- Gemini never calculates totals or business logic.
- Only summarized analytics are sent to Gemini for interpretation.

This approach keeps calculations deterministic while still benefiting from AI-generated recommendations.

---

## Architecture

The project follows a layered architecture where every layer has a single responsibility.

```
HTTP Request
      │
      ▼
Routes
      │
      ▼
Validation Middleware
      │
      ▼
Controllers
      │
      ▼
Services
      │
      ▼
Repositories
      │
      ▼
JSON Data Store
```

### Layer Responsibilities

| Layer | Responsibility |
|--------|----------------|
| Routes | Define API endpoints |
| Middleware | Validate incoming requests |
| Controllers | Handle HTTP requests and responses |
| Services | Implement business logic |
| Repositories | Read and write data |
| Data Store | JSON-based persistence |

---

## Project Structure

```
src/
├── config/          # Swagger configuration
├── constants/       # Application constants
├── controllers/     # HTTP controllers
├── middleware/      # Validation middleware
├── models/          # Domain models
├── repositories/    # Data access layer
├── routes/          # Express routes
├── services/        # Business logic
├── validators/      # Zod schemas
├── utils/           # Shared utilities
└── app.ts

tests/               # Jest & Supertest tests
data/                # JSON datastore
docs/                # Project documentation
```

---

## Technology Stack

| Technology | Purpose |
|------------|---------|
| Node.js | JavaScript runtime |
| Express.js | REST API framework |
| TypeScript | Static typing |
| Zod | Request validation |
| Swagger (OpenAPI) | Interactive API documentation |
| Jest | Unit testing |
| Supertest | API testing |
| Google Gemini | AI-powered spending insights |

---

## Getting Started

### Clone Repository

```bash
git clone https://github.com/kaleeem/Diligent-Expense-Tracker.git
cd Diligent-Expense-Tracker
```

### Install Dependencies

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root.

```env
PORT=3000
API_VERSION=v1
NODE_ENV=development

GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

> **Note: Gemini API Key**  
> The application can be run locally **without** a Gemini API key. All core features will continue to work normally, including Expense CRUD operations, Analytics summaries, the Swagger UI, and automated tests (which securely mock the AI integration).  
> 
> The key is strictly required only if you intend to execute the **AI Insights** endpoint. You can generate a free API key at [Google AI Studio](https://aistudio.google.com/app/apikey).  
> 
> *Remember to restart the development server after updating your `.env` file for the changes to take effect.*

### Run Development Server

```bash
npm run dev
```

The server will start at

```
http://localhost:3000
```

---

# How to Use

Open Swagger Documentation:

```
http://localhost:3000/api-docs
```

Swagger provides an interactive interface for testing every endpoint without using Postman.

Recommended workflow:

## Step 1 — Create an Expense

```
POST /api/v1/expenses
```

Example

```json
{
  "title": "Netflix Subscription",
  "amount": 499,
  "category": "Entertainment",
  "date": "2026-08-02",
  "notes": "Monthly subscription"
}
```

---

## Step 2 — Retrieve Expenses

```
GET /api/v1/expenses
```

Returns every stored expense.

---

## Step 3 — Filter Expenses

```
GET /api/v1/expenses?category=Food
```

Returns expenses belonging to the specified category.

---

## Step 4 — View Analytics

```
GET /api/v1/expenses/summary
```

Returns:

- Total spending
- Total transactions
- Average expense
- Largest expense
- Category-wise spending

---

## Step 5 — Generate AI Insights

```
POST /api/v1/expenses/ai-insights
```

The backend calculates all spending statistics and sends only the summarized analytics to Google Gemini.

Gemini returns:

- Spending observations
- Personalized recommendations

---

## Step 6 — Delete an Expense

```
DELETE /api/v1/expenses/{id}
```

Use the ID returned by the Get Expenses endpoint.

---

## API Documentation

Interactive Swagger UI

```
http://localhost:3000/api-docs
```

OpenAPI Specification

```
http://localhost:3000/api-docs.json
```

---

## Running Tests

Run all tests

```bash
npm test
```

Watch mode

```bash
npm run test:watch
```

Generate coverage

```bash
npm run test:coverage
```

---

## Engineering Decisions

### Repository Pattern

Business logic is separated from persistence, making it easy to replace the JSON datastore with a database in the future.

### Validation

All requests are validated using Zod before reaching the controller layer, ensuring only valid data enters the application.

### AI Integration

Financial calculations remain deterministic.

The backend computes:

- Total spending
- Average expense
- Largest expense
- Category breakdown

Only these computed analytics are sent to Google Gemini for natural-language interpretation.

This prevents AI hallucinations while maintaining reliable financial calculations.

### Error Handling

A centralized error handler provides consistent API responses across the application.

### Documentation

Swagger (OpenAPI) provides interactive documentation with request examples, response schemas, and endpoint descriptions, allowing the API to be explored without additional tools.

---

## Future Improvements

Potential enhancements include:

- PostgreSQL or MongoDB
- User authentication
- Expense editing
- Recurring expenses
- Budget tracking
- Monthly reports
- AI chat assistant
- Docker support
- CI/CD pipeline
- Rate limiting
- Caching
- User accounts

---

## Author

**Kaleem M.**

Software Engineering Assignment – Smart Expense Tracker API