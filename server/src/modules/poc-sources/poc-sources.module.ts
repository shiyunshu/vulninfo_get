import { Module } from '@nestjs/common';
import { MockDataModule } from '../../database/mock-data.module';
import { PocSourcesController } from './poc-sources.controller';
import { PocSourcesService } from './poc-sources.service';

@Module({
  imports: [MockDataModule],
  controllers: [PocSourcesController],
  providers: [PocSourcesService],
})
export class PocSourcesModule {}
