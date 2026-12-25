import { loadRobots } from './load-robots.js';
import { fetchPage } from './fetch-page.js';
import { parsePage } from './parse-page.js';
import { isSameOrigin } from './is-same-origin.js';

export async function crawl(startUrl: string, timeoutMs: number): Promise<string[]> {
  const isAllowed = await loadRobots(startUrl, timeoutMs);
  const queue = [startUrl];
  const seen = new Set(queue);
  const requested: string[] = [];

  for (const url of queue) {
    if (!isAllowed(url)) continue;

    try {
      requested.push(url);
      const { html, finalUrl, location } = await fetchPage(url, timeoutMs, 'manual');
      const links = location ? [location] : parsePage(html, finalUrl).links;

      for (const link of links) {
        if (isSameOrigin(link, startUrl) && !seen.has(link)) {
          queue.push(link);
          seen.add(link);
        }
      }
    } catch (error) {
      console.error(error);
    }
  }

  return requested;
}
