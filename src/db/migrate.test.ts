import { test, describe, expect, beforeEach, afterEach } from 'vitest';
import { pickPending, listMigrationFiles } from './migrate.js';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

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

describe('listMigrationFiles', () => {
  let dir: string;

  beforeEach(async () => {
    dir = await mkdtemp(join(tmpdir(), 'migrations-'));
  });

  afterEach(async () => {
    await rm(dir, { recursive: true, force: true });
  });

  test('returns sorted names when files are created out of order', async () => {
    await writeFile(join(dir, '002.sql'), '');
    await writeFile(join(dir, '001.sql'), '');

    const result = await listMigrationFiles(dir);

    expect(result).toEqual(['001.sql', '002.sql']);
  });

  test('returns only sql files when the folder contains other files', async () => {
    await writeFile(join(dir, '001.sql'), '');
    await writeFile(join(dir, '.gitkeep'), '');
    await writeFile(join(dir, 'notes.txt'), '');

    const result = await listMigrationFiles(dir);

    expect(result).toEqual(['001.sql']);
  });

  test('returns an empty array when there are no migrations', async () => {
    const result = await listMigrationFiles(dir);

    expect(result).toEqual([]);
  });
});
