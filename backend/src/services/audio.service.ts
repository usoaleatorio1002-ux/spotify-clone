import { audioRepository } from '../repositories/audio.repository';
import { AudioType, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class AudioService {
  async uploadAudio(data: {
    title: string;
    audioUrl: string;
    coverUrl?: string;
    duration: number;
    type: AudioType;
    artist: string;
    album?: string;
    genre?: string;
  }) {
    return audioRepository.create(data);
  }

  async getAudio(id: string) {
    const audio = await audioRepository.findById(id);
    if (!audio) {
      throw new Error('Audio not found');
    }

    // Increment views
    await audioRepository.incrementViews(id);
    return audio;
  }

  async getAllAudios(skip = 0, take = 20) {
    return audioRepository.findAll(skip, take);
  }

  async getAudioByType(type: AudioType, skip = 0, take = 20) {
    return audioRepository.findByType(type, skip, take);
  }

  async searchByArtist(artist: string, skip = 0, take = 20) {
    return audioRepository.findByArtist(artist, skip, take);
  }

  async likeAudio(audioId: string, userId: string) {
    const audio = await audioRepository.findById(audioId);
    if (!audio) {
      throw new Error('Audio not found');
    }

    return prisma.audioLike.create({
      data: {
        userId,
        audioId,
      },
    });
  }

  async unlikeAudio(audioId: string, userId: string) {
    return prisma.audioLike.delete({
      where: {
        userId_audioId: {
          userId,
          audioId,
        },
      },
    });
  }

  async getUserLikedAudios(userId: string, skip = 0, take = 20) {
    return prisma.audioLike.findMany({
      where: { userId },
      skip,
      take,
      include: {
        audio: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}

export const audioService = new AudioService();