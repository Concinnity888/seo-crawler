export class DuplicateSiteError extends Error {
  constructor(readonly url: string) {
    super(`Site with url "${url}" already exists`);
    this.name = 'DuplicateSiteError';
  }
}
