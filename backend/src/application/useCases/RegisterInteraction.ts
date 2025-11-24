import { RecombeeRepository } from '../../infrastructure/repositories/RecombeeRepository.js';

export type InteractionType = 'view' | 'purchase' | 'cart';

export interface RegisterInteractionResult {
  success: boolean;
  userId: string;
  itemId: string;
  interactionType: InteractionType;
}

export class RegisterInteraction {
  private repository: RecombeeRepository;

  constructor(databaseId: string, secretToken: string) {
    this.repository = new RecombeeRepository(databaseId, secretToken);
  }

  async execute(
    userId: string,
    itemId: string,
    interactionType: InteractionType,
    timestamp: string | null = null
  ): Promise<RegisterInteractionResult> {
    try {
      // Ensure user exists
      await this.repository.addUser(userId);

      let result;
      switch (interactionType) {
        case 'view':
          result = await this.repository.addDetailView(userId, itemId, timestamp);
          break;
        case 'purchase':
          result = await this.repository.addPurchase(userId, itemId, timestamp);
          break;
        case 'cart':
          result = await this.repository.addCartAddition(userId, itemId, timestamp);
          break;
        default:
          throw new Error(`Unknown interaction type: ${interactionType}`);
      }

      return {
        success: true,
        userId,
        itemId,
        interactionType,
        ...result
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Failed to register interaction: ${errorMessage}`);
    }
  }
}

