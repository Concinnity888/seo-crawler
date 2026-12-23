export interface FetchedPage {
  status: number;
  finalUrl: string;
  html: string;
}

export async function fetchPage(url: string, timeoutMs: number): Promise<FetchedPage> {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(timeoutMs),
  });

  return {
    status: response.status,
    finalUrl: response.url,
    html: await response.text(),
  };
}
