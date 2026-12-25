import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test, describe, expect, beforeAll, beforeEach, afterAll } from 'vitest';
import { loadRobots } from './load-robots.js';

const server = createServer((req, res) => {
  if (req.url === '/robots.txt') {
    res.writeHead(statusCode);
    res.end('User-agent: *\nDisallow: /admin/\n');
    return;
  }

  res.writeHead(404);
  res.end();
});
let baseUrl: string;
let statusCode: number;

beforeEach(() => { statusCode = 200; });

beforeAll(async () => {
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as AddressInfo;
  baseUrl = `http://127.0.0.1:${port}`;
});

afterAll(() => {
  server.closeAllConnections();
  server.close();
});

describe('loadRobots', () => {
  test('returns false when the path is disallowed', async () => {
    const isAllowed = await loadRobots(`${baseUrl}/admin/users`, 100);
    expect(isAllowed(`${baseUrl}/admin/users`)).toBe(false);
  });

  test('returns true when the path is allowed', async () => {
    const isAllowed = await loadRobots(`${baseUrl}/catalog`, 100);
    expect(isAllowed(`${baseUrl}/catalog`)).toBe(true);
  });

  test('returns true when robots.txt responds with 404', async () => {
    statusCode = 404;
    const isAllowed = await loadRobots(`${baseUrl}/admin/users`, 100);
    expect(isAllowed(`${baseUrl}/admin/users`)).toBe(true);
  });

  test('returns false when robots.txt responds with 500', async () => {
    statusCode = 500;
    const isAllowed = await loadRobots(`${baseUrl}/catalog`, 100);
    expect(isAllowed(`${baseUrl}/catalog`)).toBe(false);
  });
});
