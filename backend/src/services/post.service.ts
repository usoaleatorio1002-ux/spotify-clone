import { postRepository } from '../repositories/post.repository';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class PostService {
  async createPost(content: string, userId: string) {
    return postRepository.create({ content, userId });
  }

  async getPost(postId: string) {
    return postRepository.findById(postId);
  }

  async getFeed(skip = 0, take = 20) {
    return postRepository.findAll(skip, take);
  }

  async getUserPosts(userId: string, skip = 0, take = 20) {
    return postRepository.findByUserId(userId, skip, take);
  }

  async deletePost(postId: string, userId: string) {
    const post = await postRepository.findById(postId);
    if (!post) {
      throw new Error('Post not found');
    }

    if (post.userId !== userId) {
      throw new Error('Unauthorized');
    }

    return postRepository.delete(postId);
  }

  async likePost(postId: string, userId: string) {
    const post = await postRepository.findById(postId);
    if (!post) {
      throw new Error('Post not found');
    }

    return prisma.like.create({
      data: {
        userId,
        postId,
      },
    });
  }

  async unlikePost(postId: string, userId: string) {
    return prisma.like.delete({
      where: {
        userId_postId: {
          userId,
          postId,
        },
      },
    });
  }

  async createComment(postId: string, userId: string, content: string) {
    const post = await postRepository.findById(postId);
    if (!post) {
      throw new Error('Post not found');
    }

    return prisma.comment.create({
      data: {
        content,
        userId,
        postId,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            avatarUrl: true,
          },
        },
      },
    });
  }
}

export const postService = new PostService();