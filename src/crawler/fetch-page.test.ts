import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test, describe, expect, beforeAll, afterAll } from 'vitest';
import { fetchPage } from './fetch-page.js';

const PAGE_HTML = '<html><head><title>Котики и краулеры</title></head></html>';
const server = createServer((req, res) => {
  if (req.url === '/old') {
    res.writeHead(302, { location: '/new' });
    res.end();
    return;
  }

  if (req.url === '/silent') {
    return;
  }

  res.statusCode = ['/', '/new'].includes(req.url ?? '') ? 200 : 404;
  res.setHeader('content-type', 'text/html; charset=utf-8');
  res.end(PAGE_HTML);
});
let baseUrl: string;

beforeAll(async () => {
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as AddressInfo;
  baseUrl = `http://127.0.0.1:${port}`;
});

afterAll(() => {
  server.closeAllConnections();
  server.close();
});

describe('fetchPage', () => {
  test('returns status, final URL and body when server responds with 200', async () => {
    const { status, finalUrl, html } = await fetchPage(baseUrl, 100);

    expect(status).toBe(200);
    expect(finalUrl).toBe(`${baseUrl}/`);
    expect(html).toBe(PAGE_HTML);
  });

  test('returns status 404 when page is not found', async () => {
    const { status } = await fetchPage(`${baseUrl}/not-found`, 100);

    expect(status).toBe(404);
  });

  test('returns final URL when server redirects', async () => {
    const { status, finalUrl } = await fetchPage(`${baseUrl}/old`, 100);

    expect(status).toBe(200);
    expect(finalUrl).toBe(`${baseUrl}/new`);
  });

  test('rejects with TimeoutError when server does not respond', async () => {
    await expect(fetchPage(`${baseUrl}/silent`, 100)).rejects.toMatchObject({ name: 'TimeoutError' });
  });

  test('returns location without following when redirect is manual', async () => {
    const { status, location } = await fetchPage(`${baseUrl}/old`, 100, 'manual');

    expect(status).toBe(302);
    expect(location).toBe(`${baseUrl}/new`);
  });
});
