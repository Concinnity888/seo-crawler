import { test, expect, afterEach, beforeEach } from 'vitest';
import { buildApp } from './app.js';

let app: ReturnType<typeof buildApp>;

beforeEach(async () => {
  app = buildApp({
    logger: false,
  });
});

afterEach(async () => {
  await app.close();
});

test('GET /health returns 200 and status ok', async () => {
  const res = await app.inject('/health');

  expect(res.statusCode).toBe(200);
  expect(res.json()).toEqual({ status: 'ok' });
});

test('GET /not-found returns 404 for an unknown route', async () => {
  const res = await app.inject('/not-found');

  expect(res.statusCode).toBe(404);
});
