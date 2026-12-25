import { test, describe, expect } from 'vitest';
import { isSameOrigin } from './is-same-origin.js';

describe('isSameOrigin', () => {
  const startUrl = 'https://example.com/';

  test('returns true when only the path differs', () => {
    const url = 'https://example.com/catalog?page=2';
    expect(isSameOrigin(url, startUrl)).toBe(true);
  });

  test('returns false when the host differs', () => {
    const url = 'https://other.com/';
    expect(isSameOrigin(url, startUrl)).toBe(false);
  });

  test('returns false when the url is on a subdomain', () => {
    const url = 'https://blog.example.com/';
    expect(isSameOrigin(url, startUrl)).toBe(false);
  });

  test('returns false when the protocol differs', () => {
    const url = 'http://example.com/';
    expect(isSameOrigin(url, startUrl)).toBe(false);
  });
});
