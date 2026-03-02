import { IsString, IsOptional, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMovieFileDto {
  @IsInt()
  @ApiProperty({ example: 1 })
  movieId: number;

  @IsString()
  @ApiProperty({ example: 'https://example.com/file.mp4' })
  fileUrl: string;

  @IsString()
  @ApiProperty({ example: 'Q1080p' })
  quality: 'Q240p' | 'Q360p' | 'Q480p' | 'Q720p' | 'Q1080p' | 'Q4K';

  @IsOptional()
  @ApiProperty({ example: 'uz', required: false })
  language?: string;
}
