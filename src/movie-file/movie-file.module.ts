import { Module } from '@nestjs/common';
import { MovieFileService } from './movie-file.service';
import { MovieFileController } from './movie-file.controller';
import { PrismaModule } from '../core/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [MovieFileController],
  providers: [MovieFileService],
  exports: [MovieFileService],
})
export class MovieFileModule {}
