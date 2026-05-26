import { Module } from '@nestjs/common';
import { MockDataModule } from '../../database/mock-data.module';
import { SearchController } from './search.controller';
import { SearchService } from './search.service';

@Module({
  imports: [MockDataModule],
  controllers: [SearchController],
  providers: [SearchService],
})
export class SearchModule {}
