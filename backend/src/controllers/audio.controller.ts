import { FastifyRequest, FastifyReply } from 'fastify';
import { audioService } from '../services/audio.service';
import { AudioType } from '@prisma/client';

export class AudioController {
  async uploadAudio(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { title, audioUrl, coverUrl, duration, type, artist, album, genre } = request.body as any;

      if (!title || !audioUrl || !duration || !type || !artist) {
        return reply.status(400).send({ error: 'Missing required fields' });
      }

      const audio = await audioService.uploadAudio({
        title,
        audioUrl,
        coverUrl,
        duration,
        type: type as AudioType,
        artist,
        album,
        genre,
      });

      return reply.status(201).send(audio);
    } catch (error: any) {
      return reply.status(400).send({ error: error.message });
    }
  }

  async getAudio(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { audioId } = request.params as { audioId: string };
      const audio = await audioService.getAudio(audioId);
      return reply.send(audio);
    } catch (error: any) {
      return reply.status(404).send({ error: error.message });
    }
  }

  async getAllAudios(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { skip = 0, take = 20 } = request.query as { skip?: number; take?: number };
      const audios = await audioService.getAllAudios(skip, take);
      return reply.send(audios);
    } catch (error: any) {
      return reply.status(400).send({ error: error.message });
    }
  }

  async getAudioByType(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { type } = request.params as { type: string };
      const { skip = 0, take = 20 } = request.query as { skip?: number; take?: number };

      const audios = await audioService.getAudioByType(type as AudioType, skip, take);
      return reply.send(audios);
    } catch (error: any) {
      return reply.status(400).send({ error: error.message });
    }
  }

  async searchByArtist(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { artist } = request.query as { artist: string };
      const { skip = 0, take = 20 } = request.query as { skip?: number; take?: number };

      if (!artist) {
        return reply.status(400).send({ error: 'Artist parameter is required' });
      }

      const audios = await audioService.searchByArtist(artist, skip, take);
      return reply.send(audios);
    } catch (error: any) {
      return reply.status(400).send({ error: error.message });
    }
  }

  async likeAudio(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { audioId } = request.params as { audioId: string };
      const userId = (request.user as any).id;

      await audioService.likeAudio(audioId, userId);
      return reply.status(201).send({ message: 'Audio liked' });
    } catch (error: any) {
      return reply.status(400).send({ error: error.message });
    }
  }

  async unlikeAudio(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { audioId } = request.params as { audioId: string };
      const userId = (request.user as any).id;

      await audioService.unlikeAudio(audioId, userId);
      return reply.send({ message: 'Audio unliked' });
    } catch (error: any) {
      return reply.status(400).send({ error: error.message });
    }
  }

  async getUserLikedAudios(request: FastifyRequest, reply: FastifyReply) {
    try {
      const userId = (request.user as any).id;
      const { skip = 0, take = 20 } = request.query as { skip?: number; take?: number };

      const likedAudios = await audioService.getUserLikedAudios(userId, skip, take);
      return reply.send(likedAudios);
    } catch (error: any) {
      return reply.status(400).send({ error: error.message });
    }
  }
}

export const audioController = new AudioController();