import { Injectable } from '@nestjs/common';
import { MockDataService } from '../../database/mock-data.service';

@Injectable()
export class SearchService {
  constructor(private readonly data: MockDataService) {}

  search(keyword = '') {
    return this.data.search(keyword);
  }
}
