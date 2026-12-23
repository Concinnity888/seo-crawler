import { load } from 'cheerio';

export interface ParsedPage {
  title: string | null;
  description: string | null;
  canonical: string | null;
}

export function parsePage(html: string): ParsedPage {
  const $ = load(html);
  const title = $('title').first().text().trim() || null;
  const description = $('meta[name="description"]').attr('content')?.trim() || null;
  const canonical = $('link[rel="canonical"]').attr('href')?.trim() || null;

  return { title, description, canonical };
}
