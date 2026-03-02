import { IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateFavoriteDto {
  @IsInt()
  @ApiProperty({ example: 1 })
  userId: number;

  @IsInt()
  @ApiProperty({ example: 1 })
  movieId: number;
}
