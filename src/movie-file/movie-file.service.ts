import { Injectable } from '@nestjs/common';
import { PrismaService } from '../core/prisma/prisma.service';

@Injectable()
export class MovieFileService {
  constructor(private prisma: PrismaService) {}

  async create(dto: any) {
    return this.prisma.movieFile.create({ data: dto });
  }

  async findAll() {
    return this.prisma.movieFile.findMany();
  }

  async findOne(id: number) {
    return this.prisma.movieFile.findUnique({ where: { id } });
  }

  async update(id: number, dto: any) {
    return this.prisma.movieFile.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    return this.prisma.movieFile.delete({ where: { id } });
  }
}

