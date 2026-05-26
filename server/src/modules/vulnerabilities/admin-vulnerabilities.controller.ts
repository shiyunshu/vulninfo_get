import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { VulnerabilitiesService } from './vulnerabilities.service';

@Controller('admin/v1/vulnerabilities')
export class AdminVulnerabilitiesController {
  constructor(private readonly service: VulnerabilitiesService) {}

  @Get()
  list(@Query() query: Record<string, string>) {
    return this.service.list({
      ...query,
      page: query.page ? Number(query.page) : undefined,
      pageSize: query.pageSize ? Number(query.pageSize) : undefined,
    });
  }

  @Post()
  create(@Body() body: Record<string, unknown>) {
    return {
      id: `vuln_${Date.now()}`,
      status: 'draft',
      ...body,
    };
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return {
      id,
      ...body,
      updatedAt: new Date().toISOString(),
    };
  }

  @Post(':id/publish')
  publish(@Param('id') id: string) {
    return {
      id,
      status: 'published',
      publishedAt: new Date().toISOString(),
    };
  }
}
