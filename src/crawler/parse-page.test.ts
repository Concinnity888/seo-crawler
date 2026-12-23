import { test, describe, expect } from 'vitest';
import { parsePage } from './parse-page.js';
import { readFile } from 'node:fs/promises';

describe('parsePage', () => {
  test('returns title, description and canonical when page has all tags', async () => {
    const html = await readFile(new URL('./fixtures/page.html', import.meta.url), 'utf8');
    const result = parsePage(html);

    expect(result).toEqual({
      title: 'Котики и краулеры',
      description: 'Как краулер ищет котиков',
      canonical: 'https://example.com/cats',
    });
  });

  test('returns null for every field when page has no tags', () => {
    const html = '<html><head></head><body><h1>Пустая страница</h1></body></html>';
    const result = parsePage(html);

    expect(result).toEqual({
      title: null,
      description: null,
      canonical: null,
    });
  });
});
