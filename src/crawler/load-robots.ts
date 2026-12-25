import robotsParser from 'robots-parser';
import { fetchPage } from './fetch-page.js';

export async function loadRobots(startUrl: string, timeoutMs: number): Promise<(url: string) => boolean> {
  const robotsUrl = new URL('/robots.txt', startUrl).href;
  const { status, html } = await fetchPage(robotsUrl, timeoutMs);

  if (status >= 200 && status < 300) {
    const robots = robotsParser(robotsUrl, html);
    return (url) => robots.isAllowed(url, 'seo-crawler') ?? false;
  }

  if (status >= 400 && status < 500) {
    return () => true;
  }

  return () => false;
}
