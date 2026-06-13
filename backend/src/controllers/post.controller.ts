import { FastifyRequest, FastifyReply } from 'fastify';
import { postService } from '../services/post.service';

export class PostController {
  async createPost(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { content } = request.body as { content: string };
      const userId = (request.user as any).id;

      if (!content) {
        return reply.status(400).send({ error: 'Content is required' });
      }

      const post = await postService.createPost(content, userId);
      return reply.status(201).send(post);
    } catch (error: any) {
      return reply.status(400).send({ error: error.message });
    }
  }

  async getFeed(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { skip = 0, take = 20 } = request.query as { skip?: number; take?: number };
      const feed = await postService.getFeed(skip, take);
      return reply.send(feed);
    } catch (error: any) {
      return reply.status(400).send({ error: error.message });
    }
  }

  async getUserPosts(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { userId } = request.params as { userId: string };
      const { skip = 0, take = 20 } = request.query as { skip?: number; take?: number };

      const posts = await postService.getUserPosts(userId, skip, take);
      return reply.send(posts);
    } catch (error: any) {
      return reply.status(400).send({ error: error.message });
    }
  }

  async deletePost(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { postId } = request.params as { postId: string };
      const userId = (request.user as any).id;

      await postService.deletePost(postId, userId);
      return reply.send({ message: 'Post deleted successfully' });
    } catch (error: any) {
      return reply.status(400).send({ error: error.message });
    }
  }

  async likePost(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { postId } = request.params as { postId: string };
      const userId = (request.user as any).id;

      await postService.likePost(postId, userId);
      return reply.status(201).send({ message: 'Post liked' });
    } catch (error: any) {
      return reply.status(400).send({ error: error.message });
    }
  }

  async unlikePost(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { postId } = request.params as { postId: string };
      const userId = (request.user as any).id;

      await postService.unlikePost(postId, userId);
      return reply.send({ message: 'Post unliked' });
    } catch (error: any) {
      return reply.status(400).send({ error: error.message });
    }
  }

  async createComment(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { postId } = request.params as { postId: string };
      const { content } = request.body as { content: string };
      const userId = (request.user as any).id;

      if (!content) {
        return reply.status(400).send({ error: 'Content is required' });
      }

      const comment = await postService.createComment(postId, userId, content);
      return reply.status(201).send(comment);
    } catch (error: any) {
      return reply.status(400).send({ error: error.message });
    }
  }
}

export const postController = new PostController();