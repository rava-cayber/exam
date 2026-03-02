import { IsString, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSubscriptionPlanDto {
  @IsString()
  @ApiProperty({ example: 'Premium' })
  name: string;

  @IsNumber()
  @ApiProperty({ example: 9.99 })
  price: number;

  @IsNumber()
  @ApiProperty({ example: 30 })
  durationDays: number;

  @ApiProperty({ example: '{"feature": "HD"}' })
  features: any;

  @IsOptional()
  @ApiProperty({ example: true, required: false })
  isActive?: boolean;
}
