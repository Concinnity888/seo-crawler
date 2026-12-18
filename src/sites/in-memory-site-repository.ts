import type { Site, SiteRepository } from './site-repository.js';
import { randomUUID } from 'node:crypto';
import { DuplicateSiteError } from './errors.js';

export class InMemorySiteRepository implements SiteRepository {
  private readonly sitesById = new Map<string, Site>();
  private readonly idByUrl = new Map<string, string>();

  async create(url: string): Promise<Site> {
    if (this.idByUrl.has(url)) {
      throw new DuplicateSiteError(url);
    }

    const id = randomUUID();
    const newItem: Site = { id, url };

    this.sitesById.set(id, newItem);
    this.idByUrl.set(url, id);

    return newItem;
  }

  async findByUrl(url: string): Promise<Site | null> {
    const id = this.idByUrl.get(url);

    if (id === undefined) {
      return null;
    }

    const site = this.sitesById.get(id);

    return site ?? null;
  }

  async findById(id: string): Promise<Site | null> {
    return this.sitesById.get(id) ?? null;
  }
}
