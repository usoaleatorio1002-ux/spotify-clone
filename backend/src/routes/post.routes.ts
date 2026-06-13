import { FastifyInstance } from 'fastify';
import { postController } from '../controllers/post.controller';
import { verifyJwt } from '../middlewares/auth.middleware';

export async function postRoutes(fastify: FastifyInstance) {
  fastify.post(
    '/posts',
    { onRequest: [verifyJwt] },
    postController.createPost.bind(postController)
  );

  fastify.get('/posts/feed', postController.getFeed.bind(postController));

  fastify.get('/posts/user/:userId', postController.getUserPosts.bind(postController));

  fastify.delete(
    '/posts/:postId',
    { onRequest: [verifyJwt] },
    postController.deletePost.bind(postController)
  );

  fastify.post(
    '/posts/:postId/like',
    { onRequest: [verifyJwt] },
    postController.likePost.bind(postController)
  );

  fastify.delete(
    '/posts/:postId/like',
    { onRequest: [verifyJwt] },
    postController.unlikePost.bind(postController)
  );

  fastify.post(
    '/posts/:postId/comments',
    { onRequest: [verifyJwt] },
    postController.createComment.bind(postController)
  );
}