import { Injectable } from '@nestjs/common';
import { MockDataService } from '../../database/mock-data.service';

@Injectable()
export class SubscriptionsService {
  constructor(private readonly data: MockDataService) {}

  list() {
    return this.data.listSubscriptions();
  }

  create(body: { type: string; value: string }) {
    return this.data.addSubscription(body);
  }

  remove(id: string) {
    return this.data.removeSubscription(id);
  }
}
