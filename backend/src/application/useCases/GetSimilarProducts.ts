import { RecombeeRepository } from '../../infrastructure/repositories/RecombeeRepository.js';

export interface SimilarProductsResult {
  success: boolean;
  itemId: string;
  similarProducts: Array<{
    itemId: string;
    score: number;
  }>;
}

export class GetSimilarProducts {
  private repository: RecombeeRepository;

  constructor(databaseId: string, secretToken: string) {
    this.repository = new RecombeeRepository(databaseId, secretToken);
  }

  async execute(itemId: string, count: number = 10, scenario: string = 'ItemToItem', targetUserId: string | null = null): Promise<SimilarProductsResult> {
    try {
      const similarItems = await this.repository.recommendItemsToItem(itemId, count, scenario, targetUserId);
      return {
        success: true,
        itemId,
        similarProducts: similarItems.map(item => ({
          itemId: item.id,
          score: item.values?.score || 0
        }))
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Failed to get similar products: ${errorMessage}`);
    }
  }
}

