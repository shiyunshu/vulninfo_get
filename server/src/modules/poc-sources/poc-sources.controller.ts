import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { PocSourcesService } from './poc-sources.service';
import { PocSource } from '../../common/types';

@Controller('admin/v1')
export class PocSourcesController {
  constructor(private readonly service: PocSourcesService) {}

  @Get('poc-sources')
  list() {
    return this.service.list();
  }

  @Post('poc-sources')
  create(@Body() body: Partial<PocSource>) {
    return this.service.create(body);
  }

  @Put('poc-sources/:id')
  update(@Param('id') id: string, @Body() body: Partial<PocSource>) {
    return this.service.update(id, body);
  }

  @Get('poc-source-contents')
  contents(@Query() query: Record<string, string>) {
    return this.service.contents(query);
  }

  @Post('github-sources/test')
  testGithub() {
    return this.service.testGithub();
  }
}
