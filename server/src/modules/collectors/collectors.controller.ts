import { Controller, Post } from '@nestjs/common';
import { CollectorsService } from './collectors.service';

@Controller('admin/v1/sync-tasks')
export class CollectorsController {
  constructor(private readonly service: CollectorsService) {}

  @Post('run')
  runOnce() {
    return this.service.runOnce();
  }
}
