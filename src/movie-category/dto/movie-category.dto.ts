import { IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMovieCategoryDto {
  @IsInt()
  @ApiProperty({ example: 1 })
  movieId: number;

  @IsInt()
  @ApiProperty({ example: 1 })
  categoryId: number;
}
