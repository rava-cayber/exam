import { Injectable } from '@nestjs/common';
import { PrismaService } from '../core/prisma/prisma.service';

@Injectable()
export class SubscriptionPlanService {
  constructor(private prisma: PrismaService) {}

  async create(dto: any) {
    return this.prisma.subscriptionPlan.create({ data: dto });
  }

  async findAll() {
    return this.prisma.subscriptionPlan.findMany();
  }

  async findOne(id: number) {
    return this.prisma.subscriptionPlan.findUnique({ where: { id } });
  }

  async update(id: number, dto: any) {
    return this.prisma.subscriptionPlan.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    return this.prisma.subscriptionPlan.delete({ where: { id } });
  }
}

