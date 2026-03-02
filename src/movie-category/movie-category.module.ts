import { Module } from '@nestjs/common';
import { MovieCategoryService } from "./movie-category.service";
import { MovieCategoryController } from "./movie-category.controller"
import { PrismaModule } from '../core/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [MovieCategoryController],
  providers: [MovieCategoryService],
  exports: [MovieCategoryService],
})
export class MovieCategoryModule {}
