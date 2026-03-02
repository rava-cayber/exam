import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../core/prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async create(dto: any) {
    return this.prisma.user.create({ data: dto });
  }

  async findAll() {
    return this.prisma.user.findMany();
  }

  async findOne(id: number) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async update(id: number, dto: any) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return this.prisma.user.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return this.prisma.user.delete({ where: { id } });
  }

  async createAdmin(dto: any) {
    return this.prisma.user.create({
      data: {
        ...dto,
        role: 'admin',
      },
    });
  }

  async removeAdmin(id: number) {
    const admin = await this.prisma.user.findUnique({ where: { id } });

    if (!admin) {
      throw new NotFoundException('Admin not found');
    }

    if (admin.role !== 'admin') {
      throw new BadRequestException('Given user is not an admin');
    }

    return this.prisma.user.delete({ where: { id } });
  }
}

