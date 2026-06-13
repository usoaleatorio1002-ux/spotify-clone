import { FastifyInstance } from 'fastify';
import { audioController } from '../controllers/audio.controller';
import { verifyJwt, optionalJwt } from '../middlewares/auth.middleware';

export async function audioRoutes(fastify: FastifyInstance) {
  fastify.post(
    '/audio/upload',
    { onRequest: [verifyJwt] },
    audioController.uploadAudio.bind(audioController)
  );

  fastify.get('/audio/:audioId', audioController.getAudio.bind(audioController));

  fastify.get('/audio', audioController.getAllAudios.bind(audioController));

  fastify.get('/audio/type/:type', audioController.getAudioByType.bind(audioController));

  fastify.get('/audio/search/artist', audioController.searchByArtist.bind(audioController));

  fastify.post(
    '/audio/:audioId/like',
    { onRequest: [verifyJwt] },
    audioController.likeAudio.bind(audioController)
  );

  fastify.delete(
    '/audio/:audioId/like',
    { onRequest: [verifyJwt] },
    audioController.unlikeAudio.bind(audioController)
  );

  fastify.get(
    '/audio/user/liked',
    { onRequest: [verifyJwt] },
    audioController.getUserLikedAudios.bind(audioController)
  );
}