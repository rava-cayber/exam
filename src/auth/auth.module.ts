import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './jwt.strategy';
import * as bcrypt from 'bcrypt';
import { PrismaModule } from '../core/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [AuthService, JwtStrategy, { provide: 'BCRYPT', useValue: bcrypt }],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}
