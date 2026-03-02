import { IsNumber, IsOptional, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateReviewDto {
  @IsInt()
  @ApiProperty({ example: 1 })
  userId: number;

  @IsInt()
  @ApiProperty({ example: 1 })
  movieId: number;

  @IsNumber()
  @ApiProperty({ example: 5 })
  rating: number;

  @IsOptional()
  @ApiProperty({ example: 'Great movie!', required: false })
  comment?: string;
}
