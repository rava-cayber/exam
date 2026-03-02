import { Injectable } from '@nestjs/common';
import { PrismaService } from '../core/prisma/prisma.service';

@Injectable()
export class ProfileService {
  constructor(private prisma: PrismaService) {}

  async create(dto: any) {
    return this.prisma.profile.create({ data: dto });
  }

  async findAll() {
    return this.prisma.profile.findMany();
  }

  async findOne(id: number) {
    return this.prisma.profile.findUnique({ where: { id } });
  }

  async update(id: number, dto: any) {
    return this.prisma.profile.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    return this.prisma.profile.delete({ where: { id } });
  }
}

