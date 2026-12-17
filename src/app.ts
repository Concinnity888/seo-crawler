import Fastify, { type FastifyServerOptions, type FastifyInstance } from 'fastify';
import { randomUUID } from 'node:crypto';

export function buildApp(options: FastifyServerOptions = {}): FastifyInstance {
  const app = Fastify({
    logger: true,
    ...options,
  });

  app.get('/health', () => ({ status: 'ok' }));

  app.post<{ Body: { url: string } }>('/sites', {
    schema: {
      body: {
        type: 'object',
        required: ['url'],
        properties: {
          url: { type: 'string', pattern: '^https?:\\/\\/[^/\\s]+(\\/[^\\s]*)?$' },
        },
      },
      response: {
        201: {
          type: 'object',
          properties: { id: { type: 'string' }, url: { type: 'string' } }
        }
      },
    },
  }, (request, reply) => {
    const id = randomUUID();

    return reply.code(201).send({ id, url: request.body.url });
  });

  return app;
}
