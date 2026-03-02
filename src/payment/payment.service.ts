import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../core/prisma/prisma.service';

@Injectable()
export class PaymentService {
  constructor(private prisma: PrismaService) {}

  async create(dto: any) {
    const now = new Date();

    return this.prisma.$transaction(async (tx) => {
      const subscription = await tx.userSubscription.findUnique({
        where: { id: dto.userSubscriptionId },
        include: { plan: true },
      });

      if (!subscription) {
        throw new BadRequestException('User subscription not found');
      }

      const payment = await tx.payment.create({
        data: {
          ...dto,
          paymentDetails: dto?.paymentDetails ?? {},
          status: 'completed',
        },
      });

      const calculatedEndDate = subscription.endDate
        ? subscription.endDate
        : new Date(now.getTime() + subscription.plan.durationDays * 24 * 60 * 60 * 1000);

      await tx.userSubscription.update({
        where: { id: dto.userSubscriptionId },
        data: {
          status: 'active',
          startDate: subscription.startDate ?? now,
          endDate: calculatedEndDate,
        },
      });

      return payment;
    });
  }

  async findAll() {
    return this.prisma.payment.findMany();
  }

  async findOne(id: number) {
    return this.prisma.payment.findUnique({ where: { id } });
  }

  async update(id: number, dto: any) {
    return this.prisma.payment.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    return this.prisma.payment.delete({ where: { id } });
  }
}
