import { Injectable } from '@nestjs/common';
import { PrismaService } from '../core/prisma/prisma.service';

@Injectable()
export class ReviewService {
  constructor(private prisma: PrismaService) {}

  async create(dto: any) {
    return this.prisma.review.create({ data: dto });
  }

  async findAll() {
    return this.prisma.review.findMany();
  }

  async findOne(id: number) {
    return this.prisma.review.findUnique({ where: { id } });
  }

  async update(id: number, dto: any) {
    return this.prisma.review.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    return this.prisma.review.delete({ where: { id } });
  }
}

