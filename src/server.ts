import { buildApp } from './app.js';

const DEFAULT_PORT = 3000;
const DEFAULT_HOST = '127.0.0.1';

function readPort(raw: string | undefined): number {
  if (raw === undefined) {
    return DEFAULT_PORT;
  }

  const port = Number(raw);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid PORT "${raw}": expected an integer from 1 to 65535`);
  }

  return port;
}

function readHost(raw: string | undefined): string {
  if (raw === undefined) {
    return DEFAULT_HOST;
  }

  const host = raw.trim();

  if (host === '') {
    throw new Error('Invalid HOST: value must not be empty');
  }

  return host;
}

const app = buildApp();

try {
  await app.listen({
    port: readPort(process.env.PORT),
    host: readHost(process.env.HOST),
  });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
