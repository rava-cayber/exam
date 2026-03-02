import {
  Injectable,
  ForbiddenException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../core/prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class MovieService {
  constructor(private prisma: PrismaService) {}

  async create(
    dto: any,
    file?: { filename: string },
    fileMeta?: { quality?: string; language?: string },
  ) {
    const sourceSlug = (dto?.slug || dto?.title || '').toString();
    const baseSlug = this.slugify(sourceSlug);

    if (!baseSlug) {
      throw new BadRequestException('slug or title is required');
    }

    let movie;
    try {
      const uniqueSlug = await this.getUniqueSlug(baseSlug);
      movie = await this.prisma.movie.create({
        data: { ...dto, slug: uniqueSlug },
      });
    } catch (error) {
      if (!this.isUniqueConstraintError(error)) {
        throw error;
      }
      const fallbackSlug = await this.getUniqueSlug(baseSlug);
      movie = await this.prisma.movie.create({
        data: { ...dto, slug: fallbackSlug },
      });
    }

    if (file) {
      await this.prisma.movieFile.create({
        data: {
          movieId: movie.id,
          fileUrl: `/uploads/movies/${file.filename}`,
          quality: (fileMeta?.quality as any) || 'Q720p',
          language: fileMeta?.language || 'uz',
        },
      });
    }
    return this.prisma.movie.findUnique({
      where: { id: movie.id },
      include: { files: true },
    });
  }

  async findAll(userId: number | null) {
    if (!userId) {
      return this.prisma.movie.findMany({
        where: { subscriptionType: 'free' },
        include: { files: true },
      });
    }

    const hasPremiumAccess = await this.hasPremiumAccess(userId);
    if (hasPremiumAccess) {
      return this.prisma.movie.findMany({ include: { files: true } });
    }

    return this.prisma.movie.findMany({
      where: { subscriptionType: 'free' },
      include: { files: true },
    });
  }

  async findOne(id: number, userId: number | null) {
    const movie = await this.prisma.movie.findUnique({
      where: { id },
      include: { files: true },
    });
    if (!movie) {
      return null;
    }
    if (movie.subscriptionType === 'premium') {
      if (!userId) {
        throw new ForbiddenException('Premium subscription required');
      }

      const hasPremiumAccess = await this.hasPremiumAccess(userId);
      if (!hasPremiumAccess) {
        throw new ForbiddenException('Premium subscription required');
      }
    }
    return movie;
  }

  async update(id: number, dto: any) {
    return this.prisma.movie.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    return this.prisma.movie.delete({ where: { id } });
  }

  private async hasPremiumAccess(userId: number): Promise<boolean> {
    const subscription = await this.prisma.userSubscription.findFirst({
      where: {
        userId,
        status: 'active',
        OR: [{ endDate: null }, { endDate: { gt: new Date() } }],
        payments: {
          some: {
            status: 'completed',
          },
        },
      },
      select: { id: true },
    });

    return Boolean(subscription);
  }

  private isUniqueConstraintError(error: unknown): boolean {
    return error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002';
  }

  private slugify(value: string): string {
    return value
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[^\w\s-]/g, '')
      .trim()
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  private async getUniqueSlug(baseSlug: string): Promise<string> {
    const movies = await this.prisma.movie.findMany({
      where: { slug: { startsWith: baseSlug } },
      select: { slug: true },
    });

    const used = new Set(movies.map((movie) => movie.slug));
    if (!used.has(baseSlug)) {
      return baseSlug;
    }

    let counter = 2;
    while (used.has(`${baseSlug}-${counter}`)) {
      counter += 1;
      if (counter > 10000) {
        throw new ConflictException('Could not generate unique slug');
      }
    }
    return `${baseSlug}-${counter}`;
  }
}
