import { Module } from '@nestjs/common';
import { MockDataModule } from '../../database/mock-data.module';
import { VulnerabilitiesController } from './vulnerabilities.controller';
import { AdminVulnerabilitiesController } from './admin-vulnerabilities.controller';
import { VulnerabilitiesService } from './vulnerabilities.service';

@Module({
  imports: [MockDataModule],
  controllers: [VulnerabilitiesController, AdminVulnerabilitiesController],
  providers: [VulnerabilitiesService],
})
export class VulnerabilitiesModule {}
