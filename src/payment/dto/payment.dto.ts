import { IsString, IsNumber, IsOptional, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePaymentDto {
  @IsInt()
  @ApiProperty({ example: 1 })
  userSubscriptionId: number;

  @IsNumber()
  @ApiProperty({ example: 9.99 })
  amount: number;

  @IsString()
  @ApiProperty({ example: 'card' })
  paymentMethod: 'card' | 'paypal' | 'bank_transfer' | 'crypto';

  @ApiProperty({ example: '{"cardNumber": "**** **** **** 1234"}' })
  paymentDetails: any;

  @IsOptional()
  @ApiProperty({ example: 'completed', required: false })
  status?: 'pending' | 'completed' | 'failed' | 'refunded';

  @IsOptional()
  @ApiProperty({ example: 'external-tx-id', required: false })
  externalTransactionId?: string;
}
