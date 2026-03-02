import { Injectable } from '@nestjs/common';
import { PrismaService } from '../core/prisma/prisma.service';

@Injectable()
export class WatchHistoryService {
  constructor(private prisma: PrismaService) {}

  async create(dto: any) {
    return this.prisma.watchHistory.create({ data: dto });
  }

  async findAll() {
    return this.prisma.watchHistory.findMany();
  }

  async findOne(id: number) {
    return this.prisma.watchHistory.findUnique({ where: { id } });
  }

  async update(id: number, dto: any) {
    return this.prisma.watchHistory.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    return this.prisma.watchHistory.delete({ where: { id } });
  }
}

