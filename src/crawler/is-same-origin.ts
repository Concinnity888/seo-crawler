export function isSameOrigin(url: string, startUrl: string): boolean {
  const urlOrigin = new URL(url).origin;
  const startOrigin = new URL(startUrl).origin;

  return urlOrigin === startOrigin;
}
