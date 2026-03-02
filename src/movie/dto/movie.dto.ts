import { IsString, IsNumber, IsOptional, IsInt, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMovieDto {
  @IsString()
  @ApiProperty({ example: 'Movie Title' })
  title: string;

  @IsString()
  @ApiProperty({ example: 'movie-title' })
  slug: string;

  @IsOptional()
  @ApiProperty({ example: 'A great movie', required: false })
  description?: string;

  @IsNumber()
  @ApiProperty({ example: 2023 })
  releaseYear: number;

  @IsNumber()
  @ApiProperty({ example: 120 })
  durationMinutes: number;

  @IsOptional()
  @ApiProperty({ example: 'https://example.com/poster.png', required: false })
  posterUrl?: string;

  @IsOptional()
  @ApiProperty({ example: 8.5, required: false })
  rating?: number;

  @IsOptional()
  @IsIn(['free', 'premium'])
  @ApiProperty({ example: 'free', required: false, enum: ['free', 'premium'] })
  subscriptionType?: 'free' | 'premium';

  @IsOptional()
  @ApiProperty({ example: 100, required: false })
  viewCount?: number;

  @IsOptional()
  @IsInt()
  @ApiProperty({ example: 1, required: false })
  createdBy?: number;
}
