import Fastify from 'fastify';
import fastifyJwt from '@fastify/jwt';
import fastifyCors from '@fastify/cors';
import fastifyMultipart from '@fastify/multipart';
import fastifyCookie from '@fastify/cookie';

const fastify = Fastify({
  logger: true,
});

// Plugins
fastify.register(fastifyJwt, {
  secret: process.env.JWT_SECRET || 'your_super_secret_key',
  sign: {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },
});

fastify.register(fastifyCors, {
  origin: process.env.CORS_ORIGIN || 'http://localhost:5500',
  credentials: true,
});

fastify.register(fastifyMultipart, {
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE || '52428800'),
  },
});

fastify.register(fastifyCookie);

// Health check route
fastify.get('/health', async (request, reply) => {
  return { status: 'ok', timestamp: new Date().toISOString() };
});

// Start server
const start = async () => {
  try {
    const port = parseInt(process.env.PORT || '3000');
    await fastify.listen({ port, host: '0.0.0.0' });
    console.log(`✨ Server running at http://localhost:${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();