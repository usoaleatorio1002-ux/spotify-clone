import { PrismaClient, AudioType } from '@prisma/client';

const prisma = new PrismaClient();

export class AudioRepository {
  async create(data: {
    title: string;
    audioUrl: string;
    coverUrl?: string;
    duration: number;
    type: AudioType;
    artist: string;
    album?: string;
    genre?: string;
  }) {
    return prisma.audio.create({
      data,
    });
  }

  async findById(id: string) {
    return prisma.audio.findUnique({
      where: { id },
    });
  }

  async findAll(skip = 0, take = 20) {
    return prisma.audio.findMany({
      skip,
      take,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByType(type: AudioType, skip = 0, take = 20) {
    return prisma.audio.findMany({
      where: { type },
      skip,
      take,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByArtist(artist: string, skip = 0, take = 20) {
    return prisma.audio.findMany({
      where: { artist: { contains: artist, mode: 'insensitive' } },
      skip,
      take,
      orderBy: { createdAt: 'desc' },
    });
  }

  async incrementViews(id: string) {
    return prisma.audio.update({
      where: { id },
      data: { views: { increment: 1 } },
    });
  }
}

export const audioRepository = new AudioRepository();