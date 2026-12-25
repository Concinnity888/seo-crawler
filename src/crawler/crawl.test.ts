import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test, describe, expect, beforeAll, beforeEach, afterAll } from 'vitest';
import { crawl } from './crawl.js';

const visited: string[] = [];
const server = createServer((req, res) => {
  visited.push(req.url ?? '');

  if (req.url === '/robots.txt') {
    res.end('User-agent: *\nDisallow: /admin/\n');
  } else if (req.url === '/') {
    res.end('<a href="/catalog">1</a><a href="/admin/users">2</a><a href="/old">3</a>');
  } else if (req.url === '/old') {
    res.writeHead(302, { location: '/admin/secret' });
    res.end();
  } else {
    res.end();
  }
});
let baseUrl: string;

beforeEach(() => { visited.length = 0; });

beforeAll(async () => {
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as AddressInfo;
  baseUrl = `http://127.0.0.1:${port}`;
});

afterAll(() => {
  server.closeAllConnections();
  server.close();
});

describe('crawl', () => {
  test('does not request disallowed paths', async () => {
    await crawl(`${baseUrl}/`, 100);
    expect(visited).toContain('/catalog');
    expect(visited).not.toContain('/admin/users');
  });

  test('does not follow a redirect to a disallowed path', async () => {
    await crawl(`${baseUrl}/`, 100);
    expect(visited).toContain('/old');
    expect(visited).not.toContain('/admin/secret');
  });
});
