# AI Usage & Engineering Notes

## Overview

This document explains how AI was used during the development of the Smart Expense Tracker API and the engineering practices followed throughout the project.

The goal was not to have AI build the application end-to-end, but to use it as an engineering assistant while retaining ownership of the system design, architecture, implementation decisions, and code quality.

---

# Development Philosophy

The project was developed using an engineering-first workflow.

Before implementing any feature, the architecture, data flow, responsibilities of each layer, and expected API behavior were designed manually.

AI was then used to accelerate implementation, documentation, testing, and code reviews while every generated change was manually reviewed before being accepted.

The final architecture and engineering decisions are therefore intentional rather than AI-generated.

---

# Architecture Ownership

The following aspects of the project were designed manually before implementation:

- Overall layered architecture
- Repository pattern
- Controller-Service-Repository separation
- API endpoint design
- Request and response structure
- Validation flow
- Error handling strategy
- Swagger documentation structure
- AI integration approach
- Project folder organization
- Feature prioritization

AI assisted with implementation but did not determine the overall system design.

---

# Development Workflow

Each feature followed the same engineering process:

1. Define the requirement.
2. Design the architecture.
3. Implement a single layer at a time.
4. Review generated code.
5. Refactor where necessary.
6. Test the feature.
7. Move to the next milestone.

Breaking the project into small milestones made every component easier to review, debug and maintain.

---

# Token Optimization Strategy

The project was intentionally built using mostly free AI tools.

To make efficient use of limited requests and context windows, development was planned around small, focused milestones instead of large prompts.

The following practices were used throughout development:

- Generated one layer at a time (Model → Repository → Service → Controller → Routes).
- Reused existing constants, interfaces and utility functions whenever possible.
- Preferred incremental improvements instead of regenerating complete files.
- Reviewed and refined existing implementations instead of requesting rewrites.
- Avoided duplicate prompts by maintaining reusable project context.
- Documented completed milestones before moving to the next task.

This approach significantly reduced unnecessary token consumption while keeping the codebase consistent.

---

# AI Integration Strategy

AI is used only for interpreting spending behaviour.

All financial calculations are performed programmatically inside the backend.

Examples include:

- Total spending
- Average expense
- Largest expense
- Category breakdown
- Spending percentages
- Transaction count

Only these computed analytics are sent to Google Gemini.

Gemini never calculates totals or performs business logic. It only generates:

- Spending observations
- Personalized recommendations

Separating deterministic calculations from natural language generation improves reliability and minimizes hallucinations.

---

# Code Review Process

Every AI-generated change was manually reviewed before becoming part of the project.

Typical review activities included:

- Simplifying generated code
- Improving naming conventions
- Removing unnecessary complexity
- Eliminating duplicate logic
- Strengthening TypeScript typing
- Improving documentation
- Verifying architectural consistency
- Fixing linting issues
- Validating runtime behaviour

Generated code was treated as a draft rather than production-ready output.

---

# Engineering Practices Applied

The project intentionally follows several software engineering practices.

## Layered Architecture

Business logic is separated from HTTP handling and persistence.

```
Routes
    ↓
Middleware
    ↓
Controllers
    ↓
Services
    ↓
Repositories
    ↓
Data Store
```

Each layer has a single responsibility.

---

## Repository Pattern

The repository abstracts data access from business logic.

This allows the underlying storage implementation to change without affecting controllers or services.

For example, replacing the JSON datastore with PostgreSQL would primarily require changes inside the repository layer.

---

## Single Responsibility Principle

Each module is responsible for one concern only.

Examples:

- Controllers manage HTTP requests.
- Services contain business rules.
- Repositories perform persistence.
- Middleware validates requests.
- Swagger documents the API.

---

## Validation Before Business Logic

Incoming requests are validated using Zod before reaching the controller.

This guarantees that services operate only on valid, typed input.

---

## Consistent API Responses

Successful and failed requests follow a consistent response structure.

Success:

```json
{
  "success": true,
  "message": "...",
  "data": {}
}
```

Validation:

```json
{
  "success": false,
  "message": "...",
  "errors": []
}
```

This consistency simplifies frontend integration and improves developer experience.

---

## Type Safety

TypeScript is used throughout the project.

Interfaces, DTOs, request bodies, service return types and repository contracts are all strongly typed to reduce runtime errors.

---

## Documentation

The project includes:

- JSDoc comments
- OpenAPI (Swagger) documentation
- Example requests
- Example responses
- Validation schemas

The objective is to make the API understandable without reading the implementation.

---

## Testing

Automated tests verify:

- Endpoint behaviour
- Validation
- Repository interactions
- Analytics
- AI endpoint (mocked)
- Expected HTTP responses

External AI calls are mocked to ensure deterministic test execution.

---

# Challenges

Several practical challenges were encountered during development.

These included:

- Working within the request limits of free AI tools.
- Maintaining consistency across multiple implementation sessions.
- Keeping prompts focused to avoid unnecessary code generation.
- Integrating AI while ensuring deterministic financial calculations.
- Designing an API that remains maintainable as additional features are introduced.

Each challenge was addressed through incremental development and continuous review rather than large-scale rewrites.

---

# Lessons Learned

This project reinforced several engineering principles.

- Good architecture reduces future complexity.
- Small, incremental changes are easier to review than large rewrites.
- AI is most valuable when paired with engineering judgement.
- Deterministic business logic should remain separate from AI-generated content.
- Documentation and testing are essential parts of production-quality software.

---

# Final Reflection

AI significantly accelerated implementation, documentation and testing throughout this project.

However, architecture, feature decomposition, engineering trade-offs, system design, validation strategy and overall project direction remained deliberate human decisions.

The final result reflects a collaborative workflow where AI increased development speed while software engineering principles guided the quality, maintainability and correctness of the application.