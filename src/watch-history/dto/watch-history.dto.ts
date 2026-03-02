import { IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateWatchHistoryDto {
  @IsInt()
  @ApiProperty({ example: 1 })
  userId: number;

  @IsInt()
  @ApiProperty({ example: 1 })
  movieId: number;

  @ApiProperty({ example: '2023-01-01T12:00:00Z', required: false })
  watchedAt?: Date;
}
