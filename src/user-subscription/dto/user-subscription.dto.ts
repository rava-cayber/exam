import { IsOptional, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserSubscriptionDto {
  @IsInt()
  @ApiProperty({ example: 1 })
  userId: number;

  @IsInt()
  @ApiProperty({ example: 1 })
  planId: number;

  @IsOptional()
  @ApiProperty({ example: '2023-01-01', required: false })
  startDate?: Date;

  @IsOptional()
  @ApiProperty({ example: '2023-02-01', required: false })
  endDate?: Date;

  @IsOptional()
  @ApiProperty({ example: 'active', required: false })
  status?: 'active' | 'expired' | 'canceled' | 'pending_payment';

  @IsOptional()
  @ApiProperty({ example: true, required: false })
  autoRenew?: boolean;
}
