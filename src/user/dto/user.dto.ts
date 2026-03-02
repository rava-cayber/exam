import { IsString, IsEmail, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @IsString()
  @ApiProperty({ example: 'johndoe' })
  username: string;

  @IsEmail()
  @ApiProperty({ example: 'john.doe@example.com' })
  email: string;

  @IsString()
  @ApiProperty({ example: 'hashed-password' })
  passwordHash: string;

  @IsOptional()
  @ApiProperty({ example: 'user', required: false })
  role?: 'user' | 'admin' | 'superadmin';

  @IsOptional()
  @ApiProperty({ example: 'https://example.com/avatar.png', required: false })
  avatarUrl?: string;
}

export class CreateAdminDto {
  @IsString()
  @ApiProperty({ example: 'adminuser' })
  username: string;

  @IsEmail()
  @ApiProperty({ example: 'admin@example.com' })
  email: string;

  @IsString()
  @ApiProperty({ example: 'hashed-password' })
  passwordHash: string;

  @IsOptional()
  @ApiProperty({ example: 'https://example.com/avatar.png', required: false })
  avatarUrl?: string;
}
