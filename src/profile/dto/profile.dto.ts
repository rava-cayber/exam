import { IsOptional, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProfileDto {
  @IsInt()
  @ApiProperty({ example: 1 })
  userId: number;

  @IsOptional()
  @ApiProperty({ example: 'John Doe', required: false })
  fullName?: string;

  @IsOptional()
  @ApiProperty({ example: '+998901234567', required: false })
  phone?: string;

  @IsOptional()
  @ApiProperty({ example: 'Uzbekistan', required: false })
  country?: string;
}
