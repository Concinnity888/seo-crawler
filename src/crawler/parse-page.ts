import { load } from 'cheerio';

export interface ParsedPage {
  title: string | null;
  description: string | null;
  canonical: string | null;
  links: string[];
}

export function parsePage(html: string, pageUrl: string): ParsedPage {
  const $ = load(html);
  const title = $('title').first().text().trim() || null;
  const description = $('meta[name="description"]').attr('content')?.trim() || null;
  const canonical = $('link[rel="canonical"]').attr('href')?.trim() || null;
  const hrefs = $('a[href]').toArray()
    .map((el) => $(el).attr('href') ?? '')
    .filter((href) => !!href && URL.canParse(href, pageUrl))
    .map((href) => new URL(href, pageUrl))
    .filter((url) => ['http:', 'https:'].includes(url.protocol))
    .map((url) => {
      url.hash = '';
      return url.href;
    });
  const links = [...new Set(hrefs)];

  return { title, description, canonical, links };
}
