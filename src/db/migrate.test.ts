import { test, describe, expect } from 'vitest';
import { pickPending } from './migrate.js';

describe('pickPending', () => {
  test('returns only new files when some are already applied', () => {
    const result = pickPending(
      ['001_create_sites.sql', '002_create_runs.sql', '003_create_pages.sql', '004_create_links.sql'],
      ['001_create_sites.sql', '002_create_runs.sql'],
    );

    expect(result).toEqual(['003_create_pages.sql', '004_create_links.sql']);
  });

  test('returns an empty array when all files are applied', () => {
    const result = pickPending(
      ['001_create_sites.sql', '002_create_runs.sql', '003_create_pages.sql', '004_create_links.sql'],
      ['001_create_sites.sql', '002_create_runs.sql', '003_create_pages.sql', '004_create_links.sql'],
    );

    expect(result).toEqual([]);
  });

  test('returns all files when nothing is applied', () => {
    const result = pickPending(
      ['001_create_sites.sql', '002_create_runs.sql', '003_create_pages.sql', '004_create_links.sql'],
      [],
    );

    expect(result).toEqual(['001_create_sites.sql', '002_create_runs.sql', '003_create_pages.sql', '004_create_links.sql']);
  });
});
