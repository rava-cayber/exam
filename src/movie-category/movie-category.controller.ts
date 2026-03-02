import { Controller, Get, Post, Body, Param, Put, Delete, ParseIntPipe } from '@nestjs/common';
import { MovieCategoryService } from './movie-category.service';
import { CreateMovieCategoryDto } from './dto/movie-category.dto';

@Controller('movie-categories')
export class MovieCategoryController {
  constructor(private readonly movieCategoryService: MovieCategoryService) {}

  @Post()
  create(@Body() dto: CreateMovieCategoryDto) {
    return this.movieCategoryService.create(dto);
  }

  @Get()
  findAll() {
    return this.movieCategoryService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.movieCategoryService.findOne(id);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateMovieCategoryDto) {
    return this.movieCategoryService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.movieCategoryService.remove(id);
  }
}

