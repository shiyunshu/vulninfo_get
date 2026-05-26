import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { PocsService } from './pocs.service';
import { PocInfo } from '../../common/types';

@Controller('admin/v1/pocs')
export class AdminPocsController {
  constructor(private readonly service: PocsService) {}

  @Get()
  list() {
    return this.service.listAdmin();
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: Partial<PocInfo>) {
    return this.service.update(id, body);
  }

  @Post(':id/review')
  review(@Param('id') id: string, @Body() body: Partial<PocInfo> & { reviewComment?: string }) {
    return this.service.review(id, body);
  }
}
