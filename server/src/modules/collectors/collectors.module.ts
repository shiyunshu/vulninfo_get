import { Module } from '@nestjs/common';
import { MockDataModule } from '../../database/mock-data.module';
import { CollectorsController } from './collectors.controller';
import { CollectorsService } from './collectors.service';

@Module({
  imports: [MockDataModule],
  controllers: [CollectorsController],
  providers: [CollectorsService],
})
export class CollectorsModule {}
