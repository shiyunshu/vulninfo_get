import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { FavoritesService } from './favorites.service';

@Controller('api/v1/favorites')
export class FavoritesController {
  constructor(private readonly service: FavoritesService) {}

  @Get()
  list() {
    return this.service.list();
  }

  @Post()
  create(@Body() body: { vulnerabilityId: string }) {
    return this.service.create(body.vulnerabilityId);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
