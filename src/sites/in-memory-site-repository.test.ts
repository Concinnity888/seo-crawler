import { test, describe, expect, beforeEach } from 'vitest';
import { InMemorySiteRepository } from './in-memory-site-repository.js';
import type { SiteRepository } from './site-repository.js';
import { DuplicateSiteError } from './errors.js';

describe('InMemorySiteRepository', () => {
  let repo: SiteRepository;

  beforeEach(() => {
    repo = new InMemorySiteRepository();
  });

  test('create returns a site with a generated id', async () => {
    const site = await repo.create('https://example.com');
    expect(site).toEqual({
      id: expect.any(String) as string,
      url: 'https://example.com',
    });
  });

  test('create gives different ids to different sites', async () => {
    const firstSite = await repo.create('https://example1.com');
    const secondSite = await repo.create('https://example2.com');
    expect(firstSite.id).not.toBe(secondSite.id);
  });

  test('create rejects with DuplicateSiteError when url already exists', async () => {
    const url = 'https://example.com';
    await repo.create(url);
    await expect(repo.create(url)).rejects.toThrow(DuplicateSiteError);
  });

  test('findById returns the site created earlier', async () => {
    const site = await repo.create('https://example.com');
    const siteById = await repo.findById(site.id);
    expect(siteById).toEqual(site);
  });

  test('findById returns null for an unknown id', async () => {
    const id = 'unknown';
    await repo.create('https://example.com');
    const siteById = await repo.findById(id);
    expect(siteById).toBeNull();
  });

  test('findByUrl returns the site created earlier', async () => {
    const site = await repo.create('https://example.com');
    const siteByUrl = await repo.findByUrl(site.url);
    expect(siteByUrl).toEqual(site);
  });

  test('findByUrl returns null for an unknown url', async () => {
    await repo.create('https://example.com');
    const siteByUrl = await repo.findByUrl('https://example2.com');
    expect(siteByUrl).toBeNull();
  });
});
