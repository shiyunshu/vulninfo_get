import { Controller, Get, Headers, Param } from '@nestjs/common';
import { PocsService } from './pocs.service';

@Controller('api/v1/vulnerabilities/:id/poc')
export class PocsController {
  constructor(private readonly service: PocsService) {}

  @Get()
  getPocs(@Param('id') id: string, @Headers('x-user-role') role = 'guest') {
    return this.service.getByVulnerability(id, role);
  }
}
