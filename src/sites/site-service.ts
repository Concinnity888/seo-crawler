import type { Site, SiteRepository } from './site-repository.js';
import { DuplicateSiteError } from './errors.js';

export class SiteService {
  constructor(private readonly repository: SiteRepository) { }

  async addSite(url: string): Promise<Site> {
    const existing = await this.repository.findByUrl(url);

    if (existing) {
      throw new DuplicateSiteError(url);
    }

    return await this.repository.create(url);
  }
}
