import Fastify, { type FastifyServerOptions, type FastifyInstance } from 'fastify';

export function buildApp(options: FastifyServerOptions = {}): FastifyInstance {
  const app = Fastify({
    logger: true,
    ...options,
  });

  // eslint-disable-next-line @typescript-eslint/require-await -- Fastify handler must be async; real awaits (DB check) will be added later
  app.get('/health', async () => ({ status: 'ok' }));

  return app;
}
