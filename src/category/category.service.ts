import { Injectable } from '@nestjs/common';
import { PrismaService } from '../core/prisma/prisma.service';

@Injectable()
export class CategoryService {
  constructor(private prisma: PrismaService) {}

  async create(dto: any) {
    return this.prisma.category.create({ data: dto });
  }

  async findAll() {
    return this.prisma.category.findMany();
  }

  async findOne(id: number) {
    return this.prisma.category.findUnique({ where: { id } });
  }

  async update(id: number, dto: any) {
    return this.prisma.category.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    return this.prisma.category.delete({ where: { id } });
  }
}

