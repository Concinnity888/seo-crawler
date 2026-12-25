export interface FetchedPage {
  status: number;
  finalUrl: string;
  html: string;
  location: string | null;
}

export async function fetchPage(url: string, timeoutMs: number, redirect: 'follow' | 'manual' = 'follow'): Promise<FetchedPage> {
  const response = await fetch(url, {
    redirect,
    signal: AbortSignal.timeout(timeoutMs),
  });
  const header = response.headers.get('location');
  const location = header ? new URL(header, url).href : null;

  return {
    status: response.status,
    finalUrl: response.url,
    html: await response.text(),
    location,
  };
}
