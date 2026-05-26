import { Injectable } from '@nestjs/common';
import { MockDataService } from '../../database/mock-data.service';

@Injectable()
export class FavoritesService {
  constructor(private readonly data: MockDataService) {}

  list() {
    return this.data.listFavorites();
  }

  create(vulnerabilityId: string) {
    return this.data.addFavorite(vulnerabilityId);
  }

  remove(id: string) {
    return this.data.removeFavorite(id);
  }
}
