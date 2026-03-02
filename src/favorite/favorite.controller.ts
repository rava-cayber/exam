import { Controller, Get, Post, Body, Param, Delete, UseGuards, ParseIntPipe } from '@nestjs/common';
import { FavoriteService } from './favorite.service';
import { CreateFavoriteDto } from './dto/favorite.dto';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../core/decorators/roles.decorator';
import { RolesGuard } from '../core/guards/roles.guard';

@Controller('favorites')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class FavoriteController {
  constructor(private readonly favoriteService: FavoriteService) {}

  @Post()
  @Roles('user', 'admin')
  create(@Body() dto: CreateFavoriteDto) {
    return this.favoriteService.create(dto);
  }

  @Get()
  @Roles('user', 'admin')
  findAll() {
    return this.favoriteService.findAll();
  }

  @Get(':id')
  @Roles('user', 'admin')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.favoriteService.findOne(id);
  }

  @Delete(':id')
  @Roles('user', 'admin')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.favoriteService.remove(id);
  }
}

