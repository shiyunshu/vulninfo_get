import { Controller, Get, Param, Query } from '@nestjs/common';
import { VulnerabilitiesService } from './vulnerabilities.service';

@Controller('api/v1')
export class VulnerabilitiesController {
  constructor(private readonly service: VulnerabilitiesService) {}

  @Get('vulnerabilities')
  list(@Query() query: Record<string, string>) {
    return this.service.list({
      ...query,
      page: query.page ? Number(query.page) : undefined,
      pageSize: query.pageSize ? Number(query.pageSize) : undefined,
    });
  }

  @Get('hot-vulnerabilities')
  hot() {
    return this.service.hot();
  }

  @Get('vulnerabilities/:id')
  detail(@Param('id') id: string) {
    return this.service.detail(id);
  }
}
