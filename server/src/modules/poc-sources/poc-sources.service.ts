import { Injectable } from '@nestjs/common';
import { MockDataService } from '../../database/mock-data.service';
import { PocSource, SourcePlatform } from '../../common/types';

@Injectable()
export class PocSourcesService {
  constructor(private readonly data: MockDataService) {}

  list() {
    return this.data.listPocSources();
  }

  create(body: Partial<PocSource>) {
    return this.data.addPocSource(body);
  }

  update(id: string, body: Partial<PocSource>) {
    return this.data.updatePocSource(id, body);
  }

  contents(query: { platform?: SourcePlatform; pocDetected?: string; status?: string }) {
    return this.data.listPocSourceContents(query);
  }

  testGithub() {
    return {
      status: 'ok',
      apiBase: 'https://api.github.com',
      tokenConfigured: Boolean(process.env.GITHUB_TOKEN),
      rateLimitAware: true,
    };
  }
}
