import { Injectable } from '@nestjs/common';
import { MockDataService } from '../../database/mock-data.service';
import { PocInfo } from '../../common/types';

@Injectable()
export class PocsService {
  constructor(private readonly data: MockDataService) {}

  getByVulnerability(vulnerabilityId: string, role = 'guest') {
    return this.data.getPocs(vulnerabilityId, role);
  }

  listAdmin() {
    return this.data.listAdminPocs();
  }

  update(id: string, body: Partial<PocInfo>) {
    return this.data.updatePoc(id, body);
  }

  review(id: string, body: Partial<PocInfo> & { reviewComment?: string }) {
    return this.data.reviewPoc(id, body);
  }
}
