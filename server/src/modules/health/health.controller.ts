import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Controller('api/v1/health')
export class HealthController {
  constructor(private readonly config: ConfigService) {}

  @Get()
  getHealth() {
    return {
      status: 'ok',
      service: 'vulninfo-api',
      mockData: this.config.get<string>('ENABLE_MOCK_DATA', 'true') === 'true',
      time: new Date().toISOString(),
    };
  }
}
