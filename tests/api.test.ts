import request from 'supertest';
import app, { API_PREFIX } from '../src/app';
import { expenseRepository } from '../src/repositories/expense.repository';

// ── Mock Google Gemini and Fetch ────────────────────────────────────────────────
let mockGenerateContent = jest.fn().mockResolvedValue({
  response: {
    text: () =>
      JSON.stringify({
        observations: ['Observation 1', 'Observation 2'],
        recommendations: ['Recommendation 1', 'Recommendation 2'],
      }),
  },
});

jest.mock('@google/generative-ai', () => {
  return {
    GoogleGenerativeAI: jest.fn().mockImplementation(() => {
      return {
        getGenerativeModel: jest.fn().mockImplementation(() => {
          return {
            generateContent: (...args: any[]) => mockGenerateContent(...args),
          };
        }),
      };
    }),
  };
});

const originalFetch = global.fetch;

beforeAll(() => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({
      models: [{ name: 'models/gemini-2.5-flash' }, { name: 'models/gemini-1.5-flash' }],
    }),
  }) as jest.Mock;
});

afterAll(() => {
  global.fetch = originalFetch;
});

// ── Tests ──────────────────────────────────────────────────────────────────────

describe('Smart Expense Tracker API API Tests', () => {
  beforeEach(async () => {
    // Reset the JSON datastore between tests
    await expenseRepository.save([]);
  });

  describe('1. Health Check', () => {
    it('GET / should return 200 and correct message', async () => {
      const res = await request(app).get('/');
      expect(res.status).toBe(200);
      expect(res.body).toEqual({ message: 'Expense Tracker API is running.' });
    });
  });

  describe('2. Create Expense, 8. Validation Middleware', () => {
    it('should create a valid expense and return 201', async () => {
      const res = await request(app).post(`${API_PREFIX}/expenses`).send({
        title: 'Lunch',
        amount: 25.5,
        category: 'Food',
        date: '2026-08-01',
      });
      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe('Lunch');
      expect(res.body.data.id).toBeDefined();
    });

    it('should fail with invalid title (validation)', async () => {
      const res = await request(app).post(`${API_PREFIX}/expenses`).send({
        title: 'L', // too short
        amount: 25.5,
        category: 'Food',
        date: '2026-08-01',
      });
      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errors).toBeDefined();
    });

    it('should fail with invalid amount (validation)', async () => {
      const res = await request(app).post(`${API_PREFIX}/expenses`).send({
        title: 'Lunch',
        amount: -10, // invalid
        category: 'Food',
        date: '2026-08-01',
      });
      expect(res.status).toBe(400);
      expect(res.body.errors).toBeDefined();
    });

    it('should fail with invalid category (validation)', async () => {
      const res = await request(app).post(`${API_PREFIX}/expenses`).send({
        title: 'Lunch',
        amount: 25.5,
        category: 123, // invalid type
        date: '2026-08-01',
      });
      expect(res.status).toBe(400);
      expect(res.body.errors).toBeDefined();
    });

    it('should fail with invalid date (validation)', async () => {
      const res = await request(app).post(`${API_PREFIX}/expenses`).send({
        title: 'Lunch',
        amount: 25.5,
        category: 'Food',
        date: '2026-99-99', // invalid date
      });
      expect(res.status).toBe(400);
      expect(res.body.errors).toBeDefined();
    });

    it('should fail when missing required fields', async () => {
      const res = await request(app).post(`${API_PREFIX}/expenses`).send({});
      expect(res.status).toBe(400);
      expect(res.body.errors).toBeDefined();
    });
  });

  describe('3. Get Expenses, 4. Category Filter', () => {
    beforeEach(async () => {
      await request(app).post(`${API_PREFIX}/expenses`).send({
        title: 'Lunch',
        amount: 25.5,
        category: 'Food',
        date: '2026-08-01',
      });
      await request(app).post(`${API_PREFIX}/expenses`).send({
        title: 'Taxi',
        amount: 15,
        category: 'Travel',
        date: '2026-08-01',
      });
    });

    it('GET /api/v1/expenses should return 200 and an array', async () => {
      const res = await request(app).get(`${API_PREFIX}/expenses`);
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.data.length).toBe(2);
    });

    it('GET /api/v1/expenses?category=Food should return only matching expenses', async () => {
      const res = await request(app).get(`${API_PREFIX}/expenses?category=Food`);
      expect(res.status).toBe(200);
      expect(res.body.data.length).toBe(1);
      expect(res.body.data[0].category).toBe('Food');
    });
  });

  describe('5. Delete Expense', () => {
    it('should return 200 when deleting an existing expense', async () => {
      const createRes = await request(app).post(`${API_PREFIX}/expenses`).send({
        title: 'Lunch',
        amount: 25.5,
        category: 'Food',
        date: '2026-08-01',
      });
      const id = createRes.body.data.id;

      const delRes = await request(app).delete(`${API_PREFIX}/expenses/${id}`);
      expect(delRes.status).toBe(200);
      expect(delRes.body.success).toBe(true);
    });

    it('should return 404 when deleting a non-existing expense', async () => {
      const delRes = await request(app).delete(`${API_PREFIX}/expenses/a9999999-9999-9999-9999-999999999999`);
      expect(delRes.status).toBe(404);
      expect(delRes.body.success).toBe(false);
    });
  });

  describe('6. Expense Summary', () => {
    it('should calculate accurate summary details', async () => {
      await request(app).post(`${API_PREFIX}/expenses`).send({
        title: 'Lunch',
        amount: 30,
        category: 'Food',
        date: '2026-08-01',
      });
      await request(app).post(`${API_PREFIX}/expenses`).send({
        title: 'Dinner',
        amount: 70,
        category: 'Food',
        date: '2026-08-01',
      });

      const res = await request(app).get(`${API_PREFIX}/expenses/summary`);
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.totalExpenses).toBe(100);
      expect(res.body.data.totalCount).toBe(2);
      expect(res.body.data.categoryBreakdown).toBeDefined();
      expect(res.body.data.categoryBreakdown['Food']).toBeDefined();
    });
  });

  describe('7. AI Insights', () => {
    it('should fail with NoExpensesError when datastore is empty', async () => {
      const res = await request(app).post(`${API_PREFIX}/expenses/ai-insights`);
      expect(res.status).toBe(400); // Mapped to 400 Bad Request
      expect(res.body.success).toBe(false);
    });

    it('should handle GeminiError when API fails', async () => {
      // Mock failure via throw
      const originalMock = mockGenerateContent;
      mockGenerateContent = jest.fn().mockRejectedValue(new Error('API Down'));

      // Need data to run AI insights
      await request(app).post(`${API_PREFIX}/expenses`).send({
        title: 'Lunch', amount: 30, category: 'Food', date: '2026-08-01',
      });

      const res = await request(app).post(`${API_PREFIX}/expenses/ai-insights`);
      expect(res.status).toBe(500);
      expect(res.body.success).toBe(false);

      // Restore mock
      mockGenerateContent = originalMock;
    });

    it('should handle API fallback gracefully when model not found', async () => {
      const originalMock = mockGenerateContent;
      mockGenerateContent = jest.fn()
        .mockRejectedValueOnce(new Error('model not found'))
        .mockResolvedValueOnce({
          response: {
            text: () => JSON.stringify({ observations: [], recommendations: [] }),
          },
        });

      await request(app).post(`${API_PREFIX}/expenses`).send({
        title: 'Lunch', amount: 30, category: 'Food', date: '2026-08-01',
      });

      const res = await request(app).post(`${API_PREFIX}/expenses/ai-insights`);
      expect(res.status).toBe(200);
      mockGenerateContent = originalMock;
    });

    it('should handle JSON parse error on bad model output', async () => {
      const originalMock = mockGenerateContent;
      mockGenerateContent = jest.fn().mockResolvedValueOnce({
        response: { text: () => 'I am sorry, this is not JSON...' },
      });

      await request(app).post(`${API_PREFIX}/expenses`).send({
        title: 'Lunch', amount: 30, category: 'Food', date: '2026-08-01',
      });

      const res = await request(app).post(`${API_PREFIX}/expenses/ai-insights`);
      expect(res.status).toBe(500);
      mockGenerateContent = originalMock;
    });

    it('should generate analytics, observations, and recommendations', async () => {
      process.env.GEMINI_API_KEY = 'mock_api_key_for_tests';
      
      // Need data to run AI insights without triggering NoExpensesError
      await request(app).post(`${API_PREFIX}/expenses`).send({
        title: 'Lunch', amount: 30, category: 'Food', date: '2026-08-01',
      });

      const res = await request(app).post(`${API_PREFIX}/expenses/ai-insights`);
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      
      const { analytics, aiInsights } = res.body.data;
      expect(analytics).toBeDefined();
      expect(analytics.totalSpent).toBe(30);
      
      expect(aiInsights).toBeDefined();
      expect(aiInsights.observations).toEqual(['Observation 1', 'Observation 2']);
      expect(aiInsights.recommendations).toEqual(['Recommendation 1', 'Recommendation 2']);
    });
  });
});
