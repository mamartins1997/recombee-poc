import { Request, Response } from 'express';
import { RegisterInteraction, InteractionType } from '../../application/useCases/RegisterInteraction.js';

export class InteractionController {
  private registerInteractionUseCase: RegisterInteraction;

  constructor(databaseId: string, secretToken: string) {
    this.registerInteractionUseCase = new RegisterInteraction(databaseId, secretToken);
  }

  async registerInteraction(req: Request, res: Response): Promise<void> {
    try {
      const { userId, itemId, interactionType, timestamp } = req.body;

      if (!userId || !itemId || !interactionType) {
        res.status(400).json({
          success: false,
          error: 'userId, itemId, and interactionType are required'
        });
        return;
      }

      if (!['view', 'purchase', 'cart'].includes(interactionType)) {
        res.status(400).json({
          success: false,
          error: 'interactionType must be one of: view, purchase, cart'
        });
        return;
      }

      const result = await this.registerInteractionUseCase.execute(
        userId,
        itemId,
        interactionType as InteractionType,
        timestamp || null
      );

      res.json({
        success: true,
        ...result
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      res.status(500).json({
        success: false,
        error: errorMessage
      });
    }
  }
}

