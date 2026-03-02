import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCategoryDto {
  @IsString()
  @ApiProperty({ example: 'Action' })
  name: string;

  @IsString()
  @ApiProperty({ example: 'action' })
  slug: string;

  @IsOptional()
  @ApiProperty({ example: 'Action movies', required: false })
  description?: string;
}
