import { Injectable } from '@nestjs/common';
import { PrismaService } from '../core/prisma/prisma.service';

@Injectable()
export class FavoriteService {
  constructor(private prisma: PrismaService) {}

  async create(dto: any) {
    return this.prisma.favorite.create({ data: dto });
  }

  async findAll() {
    return this.prisma.favorite.findMany();
  }

  async findOne(id: number) {
    return this.prisma.favorite.findUnique({ where: { id } });
  }

  async remove(id: number) {
    return this.prisma.favorite.delete({ where: { id } });
  }
}

