export interface Site {
  id: string;
  url: string;
}

export interface SiteRepository {
  create(url: string): Promise<Site>;
  findByUrl(url: string): Promise<Site | null>;
  findById(id: string): Promise<Site | null>;
}
