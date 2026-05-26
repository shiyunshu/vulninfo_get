import { Module } from '@nestjs/common';
import { MockDataModule } from '../../database/mock-data.module';
import { PocsController } from './pocs.controller';
import { AdminPocsController } from './admin-pocs.controller';
import { PocsService } from './pocs.service';

@Module({
  imports: [MockDataModule],
  controllers: [PocsController, AdminPocsController],
  providers: [PocsService],
})
export class PocsModule {}
