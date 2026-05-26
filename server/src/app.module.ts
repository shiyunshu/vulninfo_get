import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { MockDataModule } from './database/mock-data.module';
import { HealthModule } from './modules/health/health.module';
import { AuthModule } from './modules/auth/auth.module';
import { VulnerabilitiesModule } from './modules/vulnerabilities/vulnerabilities.module';
import { PocsModule } from './modules/pocs/pocs.module';
import { PocSourcesModule } from './modules/poc-sources/poc-sources.module';
import { SearchModule } from './modules/search/search.module';
import { FavoritesModule } from './modules/favorites/favorites.module';
import { SubscriptionsModule } from './modules/subscriptions/subscriptions.module';
import { CollectorsModule } from './modules/collectors/collectors.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    MockDataModule,
    HealthModule,
    AuthModule,
    VulnerabilitiesModule,
    PocsModule,
    PocSourcesModule,
    SearchModule,
    FavoritesModule,
    SubscriptionsModule,
    CollectorsModule,
  ],
})
export class AppModule {}
