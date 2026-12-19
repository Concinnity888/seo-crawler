import { test, expect, afterEach, beforeEach } from 'vitest';
import { buildApp } from './app.js';
import { InMemorySiteRepository } from './sites/in-memory-site-repository.js';
import { SiteService } from './sites/site-service.js';
import type { SiteRepository } from './sites/site-repository.js';

let app: ReturnType<typeof buildApp>;
let repo: SiteRepository;
let siteService: SiteService;

beforeEach(() => {
  repo = new InMemorySiteRepository();
  siteService = new SiteService(repo);

  app = buildApp(
    { siteService },
    {
      logger: false,
    }
  );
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

test('POST /sites returns 201 and the created site for a valid URL', async () => {
  const res = await app.inject({
    method: 'POST',
    url: '/sites',
    payload: {
      url: 'https://example.com',
    },
  });

  expect(res.statusCode).toBe(201);
  expect(res.json()).toEqual({
    id: expect.any(String) as string,
    url: 'https://example.com',
  });
});

test.each([
  { condition: 'url is missing', payload: {} },
  { condition: 'url is not a string', payload: { url: 123 } },
  { condition: 'url is not a valid URL', payload: { url: 'example.com' } },
  { condition: 'url protocol is not http or https', payload: { url: 'ftp://example.com' } },
])('POST /sites returns 400 when $condition', async ({ payload }) => {
  const res = await app.inject({
    method: 'POST',
    url: '/sites',
    payload,
  });

  expect(res.statusCode).toBe(400);
});

test('POST /sites returns 409 when the site already exists', async () => {
  await app.inject({
    method: 'POST',
    url: '/sites',
    payload: { url: 'https://example.com' },
  });
  const res = await app.inject({
    method: 'POST',
    url: '/sites',
    payload: { url: 'https://example.com' },
  });

  expect(res.statusCode).toBe(409);
});
