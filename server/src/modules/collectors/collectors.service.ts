import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { MockDataService } from '../../database/mock-data.service';

@Injectable()
export class CollectorsService {
  private readonly logger = new Logger(CollectorsService.name);

  constructor(private readonly data: MockDataService) {}

  @Cron(CronExpression.EVERY_5_MINUTES)
  scheduledCollect() {
    const result = this.data.simulateCollect();
    this.logger.log(`Simulated collector run: ${JSON.stringify(result)}`);
  }

  runOnce() {
    return this.data.simulateCollect();
  }
}
