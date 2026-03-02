import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @IsString()
  @ApiProperty({ example: 'johndoe' })
  username: string;

  @IsString()
  @ApiProperty({ example: 'password123' })
  password: string;
}

export class RegisterDto {
  @IsString()
  @ApiProperty({ example: 'johndoe' })
  username: string;

  @IsString()
  @ApiProperty({ example: 'johndoe@example.com' })
  email: string;

  @IsString()
  @ApiProperty({ example: 'password123' })
  password: string;
}
