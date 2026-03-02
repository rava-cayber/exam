import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards, ParseIntPipe } from '@nestjs/common';
import { WatchHistoryService } from './watch-history.service';
import { CreateWatchHistoryDto } from './dto/watch-history.dto';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../core/decorators/roles.decorator';
import { RolesGuard } from '../core/guards/roles.guard';

@Controller('watch-history')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class WatchHistoryController {
  constructor(private readonly watchHistoryService: WatchHistoryService) {}

  @Post()
  @Roles('user', 'admin')
  create(@Body() dto: CreateWatchHistoryDto) {
    return this.watchHistoryService.create(dto);
  }

  @Get()
  @Roles('user', 'admin')
  findAll() {
    return this.watchHistoryService.findAll();
  }

  @Get(':id')
  @Roles('user', 'admin')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.watchHistoryService.findOne(id);
  }

  @Put(':id')
  @Roles('admin')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateWatchHistoryDto) {
    return this.watchHistoryService.update(id, dto);
  }

  @Delete(':id')
  @Roles('admin')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.watchHistoryService.remove(id);
  }
}

