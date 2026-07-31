import { promises as fs } from 'fs';
import path from 'path';
import type { Expense } from '../models/expense.model';

// ── Data file path ────────────────────────────────────────────────────────────

/**
 * Absolute path to the JSON flat-file that acts as the data store.
 * Resolved relative to the project root so it works regardless of the
 * current working directory at runtime.
 */
const DATA_FILE = path.resolve(process.cwd(), 'data', 'expenses.json');

// ── Internal helpers ──────────────────────────────────────────────────────────

/**
 * Ensures `data/expenses.json` exists.
 * If the file or its parent directory is missing, both are created and
 * the file is seeded with an empty JSON array.
 *
 * Called at the start of every read/write operation so callers never
 * need to think about first-run initialisation.
 */
async function ensureFile(): Promise<void> {
  try {
    await fs.access(DATA_FILE);
  } catch {
    // File (or directory) does not exist — create both.
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, '[]', 'utf-8');
  }
}

/**
 * Reads and parses the JSON data file, returning a typed array.
 *
 * @throws {Error} When the file content is not valid JSON.
 */
async function readFile(): Promise<Expense[]> {
  await ensureFile();
  const raw = await fs.readFile(DATA_FILE, 'utf-8');
  try {
    return JSON.parse(raw) as Expense[];
  } catch {
    throw new Error(
      'Failed to parse expenses.json. The file contains invalid JSON.',
    );
  }
}

/**
 * Serialises and writes the expense array back to disk atomically.
 * Uses 2-space indentation so the file remains human-readable.
 *
 * @param expenses - The full array of expenses to persist.
 */
async function writeFile(expenses: Expense[]): Promise<void> {
  await ensureFile();
  await fs.writeFile(DATA_FILE, JSON.stringify(expenses, null, 2), 'utf-8');
}

// ── Public repository methods ─────────────────────────────────────────────────

/**
 * Retrieves every expense record from the data store.
 *
 * @returns Resolves with all stored expenses (may be an empty array).
 */
export async function getAll(): Promise<Expense[]> {
  return readFile();
}

/**
 * Finds a single expense by its unique identifier.
 *
 * @param id - The UUID of the expense to find.
 * @returns Resolves with the matching `Expense`, or `null` if not found.
 */
export async function getById(id: string): Promise<Expense | null> {
  const expenses = await readFile();
  return expenses.find((e) => e.id === id) ?? null;
}

/**
 * Appends a fully-formed expense record to the data store.
 *
 * The caller (service layer) is responsible for generating the `id`
 * and `createdAt` fields before passing the record here.
 *
 * @param expense - The complete expense object to persist.
 * @returns Resolves with the persisted expense (identical to the input).
 */
export async function create(expense: Expense): Promise<Expense> {
  const expenses = await readFile();
  expenses.push(expense);
  await writeFile(expenses);
  return expense;
}

/**
 * Removes a single expense by ID from the data store.
 *
 * @param id - The UUID of the expense to delete.
 * @returns Resolves with `true` when deleted, `false` when the ID was not found.
 */
export async function remove(id: string): Promise<boolean> {
  const expenses = await readFile();
  const index = expenses.findIndex((e) => e.id === id);

  if (index === -1) {
    return false;
  }

  expenses.splice(index, 1);
  await writeFile(expenses);
  return true;
}

/**
 * Overwrites the entire data store with the provided expense array.
 *
 * Intended for bulk operations (e.g. batch updates) performed by the
 * service layer after it has already retrieved and modified the list.
 *
 * @param expenses - The full array to persist.
 */
export async function save(expenses: Expense[]): Promise<void> {
  await writeFile(expenses);
}

// ── Named export object ───────────────────────────────────────────────────────

/**
 * The expense repository — the single point of access for all
 * expense persistence operations.
 *
 * Import this object in the service layer:
 * @example
 * import { expenseRepository } from '../repositories/expense.repository';
 * const expenses = await expenseRepository.getAll();
 */
export const expenseRepository = {
  getAll,
  getById,
  create,
  remove,
  save,
};
