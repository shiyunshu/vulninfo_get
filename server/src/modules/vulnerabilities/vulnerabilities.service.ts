import { Injectable } from '@nestjs/common';
import { MockDataService } from '../../database/mock-data.service';
import { PocStatus, Severity, SourcePlatform } from '../../common/types';

@Injectable()
export class VulnerabilitiesService {
  constructor(private readonly data: MockDataService) {}

  list(query: {
    keyword?: string;
    severity?: Severity;
    pocStatus?: PocStatus;
    source?: SourcePlatform;
    vulnType?: string;
    sort?: string;
    page?: number;
    pageSize?: number;
  }) {
    return this.data.listVulnerabilities(query);
  }

  hot() {
    return this.data.getHotVulnerabilities();
  }

  detail(id: string) {
    return this.data.getVulnerability(id);
  }
}
