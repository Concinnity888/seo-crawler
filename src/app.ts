import Fastify, { type FastifyServerOptions, type FastifyInstance } from 'fastify';

export function buildApp(options: FastifyServerOptions = {}): FastifyInstance {
  const app = Fastify({
    logger: true,
    ...options,
  });

  app.get('/health', async () => ({ status: 'ok' }));

  return app;
}
