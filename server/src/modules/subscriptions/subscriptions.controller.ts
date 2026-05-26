import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { SubscriptionsService } from './subscriptions.service';

@Controller('api/v1/subscriptions')
export class SubscriptionsController {
  constructor(private readonly service: SubscriptionsService) {}

  @Get()
  list() {
    return this.service.list();
  }

  @Post()
  create(@Body() body: { type: string; value: string }) {
    return this.service.create(body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
