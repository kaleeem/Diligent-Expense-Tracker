/**
 * Standard API response envelope used across all endpoints.
 *
 * Every response — success or error — is wrapped in this shape
 * so clients always know what to expect.
 */

// ── Success response ──────────────────────────────────────────────────────────

/**
 * Returned when a request is processed successfully.
 *
 * @template T  The shape of the `data` payload (defaults to `unknown`).
 */
export interface ApiSuccessResponse<T = unknown> {
  success: true;
  message: string;
  data: T;
}

// ── Error response ────────────────────────────────────────────────────────────

/**
 * Returned when a request fails for any reason (validation, not-found, etc.).
 * Optionally carries structured error details for validation failures.
 */
export interface ApiErrorResponse {
  success: false;
  message: string;
  /** Optional field-level validation errors (e.g. from Zod). */
  errors?: Record<string, string[]>;
}

// ── Union helper ──────────────────────────────────────────────────────────────

/**
 * Discriminated union of success and error responses.
 * Useful as the return type of service/controller functions.
 *
 * @template T  The shape of the success `data` payload.
 */
export type ApiResponse<T = unknown> = ApiSuccessResponse<T> | ApiErrorResponse;
