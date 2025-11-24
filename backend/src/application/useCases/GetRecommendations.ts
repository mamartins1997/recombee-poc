import { RecombeeRepository } from '../../infrastructure/repositories/RecombeeRepository.js';

export interface RecommendationResult {
  success: boolean;
  userId: string;
  recommendations: Array<{
    itemId: string;
    score: number;
  }>;
}

export class GetRecommendations {
  private repository: RecombeeRepository;

  constructor(databaseId: string, secretToken: string) {
    this.repository = new RecombeeRepository(databaseId, secretToken);
  }

  async execute(userId: string, count: number = 10, scenario: string = 'default'): Promise<RecommendationResult> {
    try {
      const recommendations = await this.repository.recommendItemsToUser(userId, count, scenario);
      return {
        success: true,
        userId,
        recommendations: recommendations.map(rec => ({
          itemId: rec.id,
          score: rec.values?.score || 0
        }))
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Failed to get recommendations: ${errorMessage}`);
    }
  }
}

