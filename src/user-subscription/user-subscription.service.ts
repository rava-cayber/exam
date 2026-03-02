import { Injectable } from '@nestjs/common';
import { PrismaService } from '../core/prisma/prisma.service';

@Injectable()
export class UserSubscriptionService {
  constructor(private prisma: PrismaService) {}

  async create(dto: any) {
    return this.prisma.userSubscription.create({ data: dto });
  }

  async findAll() {
    return this.prisma.userSubscription.findMany();
  }

  async findOne(id: number) {
    return this.prisma.userSubscription.findUnique({ where: { id } });
  }

  async update(id: number, dto: any) {
    return this.prisma.userSubscription.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    return this.prisma.userSubscription.delete({ where: { id } });
  }
}

