import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards, ParseIntPipe } from '@nestjs/common';
import { UserSubscriptionService } from './user-subscription.service';
import { CreateUserSubscriptionDto } from './dto/user-subscription.dto';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../core/decorators/roles.decorator';
import { RolesGuard } from '../core/guards/roles.guard';

@Controller('user-subscriptions')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class UserSubscriptionController {
  constructor(private readonly userSubscriptionService: UserSubscriptionService) {}

  @Post()
  @Roles('user', 'admin')
  create(@Body() dto: CreateUserSubscriptionDto) {
    return this.userSubscriptionService.create(dto);
  }

  @Get()
  @Roles('admin', 'user')
  findAll() {
    return this.userSubscriptionService.findAll();
  }

  @Get(':id')
  @Roles('admin', 'user')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.userSubscriptionService.findOne(id);
  }

  @Put(':id')
  @Roles('admin')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateUserSubscriptionDto) {
    return this.userSubscriptionService.update(id, dto);
  }

  @Delete(':id')
  @Roles('admin')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.userSubscriptionService.remove(id);
  }
}

