import { test, describe, expect, beforeEach } from 'vitest';
import { InMemorySiteRepository } from './in-memory-site-repository.js';
import type { SiteRepository } from './site-repository.js';
import { SiteService } from './site-service.js';
import { DuplicateSiteError } from './errors.js';


describe('SiteService', () => {
  let repo: SiteRepository;
  let service: SiteService;

  beforeEach(() => {
    repo = new InMemorySiteRepository();
    service = new SiteService(repo);
  });

  test('addSite returns the created site', async () => {
    const url = 'https://example.com';
    const site = await service.addSite(url);
    const siteByRepo = await repo.findByUrl(url);
    expect(site).toEqual({
      id: expect.any(String) as string,
      url,
    });
    expect(site).toEqual(siteByRepo);
  });

  test('addSite rejects with DuplicateSiteError when url already exists', async () => {
    const url = 'https://example.com';
    await service.addSite(url);
    await expect(service.addSite(url)).rejects.toThrow(DuplicateSiteError);
  });

  test('addSite does not create a second site for the same url', async () => {
    const url = 'https://example.com';
    const site = await service.addSite(url);
    await service.addSite(url).catch(() => { });
    const siteByRepo = await repo.findByUrl(url);
    expect(siteByRepo).toEqual(site);
  });
});
