import { Injectable } from '@nestjs/common';
import { PrismaService } from '../core/prisma/prisma.service';

@Injectable()
export class MovieCategoryService {
  constructor(private prisma: PrismaService) {}

  async create(dto: any) {
    return this.prisma.movieCategory.create({ data: dto });
  }

  async findAll() {
    return this.prisma.movieCategory.findMany();
  }

  async findOne(id: number) {
    return this.prisma.movieCategory.findUnique({ where: { id } });
  }

  async update(id: number, dto: any) {
    return this.prisma.movieCategory.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    return this.prisma.movieCategory.delete({ where: { id } });
  }
}

