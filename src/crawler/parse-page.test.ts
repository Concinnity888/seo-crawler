import { test, describe, expect } from 'vitest';
import { parsePage } from './parse-page.js';
import { readFile } from 'node:fs/promises';

describe('parsePage', () => {
  const pageUrl = 'https://example.com/blog/post';

  test('returns title, description, canonical and links when page has all tags', async () => {
    const html = await readFile(new URL('./fixtures/page.html', import.meta.url), 'utf8');
    const result = parsePage(html, pageUrl);

    expect(result).toEqual({
      title: 'Котики и краулеры',
      description: 'Как краулер ищет котиков',
      canonical: 'https://example.com/cats',
      links: [
        'https://example.com/about',
        'https://example.com/blog/dogs',
        'https://other.com/page',
      ],
    });
  });

  test('returns null fields and empty links when page has no tags', () => {
    const html = '<html><head></head><body><h1>Пустая страница</h1></body></html>';
    const result = parsePage(html, pageUrl);

    expect(result).toEqual({
      title: null,
      description: null,
      canonical: null,
      links: [],
    });
  });
});
