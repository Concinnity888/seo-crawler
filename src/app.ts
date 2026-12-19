import Fastify, { type FastifyServerOptions, type FastifyInstance } from 'fastify';
import type { SiteService } from './sites/site-service.js';
import { DuplicateSiteError } from './sites/errors.js';

interface AppDependencies {
  siteService: SiteService;
}

export function buildApp(deps: AppDependencies, options: FastifyServerOptions = {}): FastifyInstance {
  const { siteService } = deps;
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
  }, async (request, reply) => {
    const url = request.body.url;

    try {
      const site = await siteService.addSite(url);

      return reply.code(201).send(site);
    } catch (error) {
      if (error instanceof DuplicateSiteError) {
        return reply.code(409).send({ message: error.message });
      }

      throw error;
    }
  });

  return app;
}
