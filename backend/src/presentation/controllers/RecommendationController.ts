import { Request, Response } from 'express';
import { GetRecommendations } from '../../application/useCases/GetRecommendations.js';
import { GetSimilarProducts } from '../../application/useCases/GetSimilarProducts.js';
import { mockProducts } from '../../../data/mockData.js';
import { ProductDTO } from '../../application/dtos/ProductDTO.js';

export class RecommendationController {
  private getRecommendationsUseCase: GetRecommendations;
  private getSimilarProductsUseCase: GetSimilarProducts;

  constructor(databaseId: string, secretToken: string) {
    this.getRecommendationsUseCase = new GetRecommendations(databaseId, secretToken);
    this.getSimilarProductsUseCase = new GetSimilarProducts(databaseId, secretToken);
  }

  async getRecommendationsForUser(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = req.params;
      const count = parseInt(req.query.count as string) || 10;
      const scenario = (req.query.scenario as string) || 'default';

      const result = await this.getRecommendationsUseCase.execute(userId, count, scenario);
      
      // Enrich with product details
      const enrichedRecommendations = result.recommendations.map(rec => {
        const product = mockProducts.find(p => p.id === rec.itemId);
        return {
          ...rec,
          product: product ? new ProductDTO(product) : null
        };
      });

      res.json({
        success: true,
        userId: result.userId,
        recommendations: enrichedRecommendations
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      res.status(500).json({
        success: false,
        error: errorMessage
      });
    }
  }

  async getSimilarProducts(req: Request, res: Response): Promise<void> {
    try {
      const { itemId } = req.params;
      const count = parseInt(req.query.count as string) || 10;
      const scenario = (req.query.scenario as string) || 'default';

      const result = await this.getSimilarProductsUseCase.execute(itemId, count, scenario);
      
      // Enrich with product details
      const enrichedSimilar = result.similarProducts.map(sim => {
        const product = mockProducts.find(p => p.id === sim.itemId);
        return {
          ...sim,
          product: product ? new ProductDTO(product) : null
        };
      });

      res.json({
        success: true,
        itemId: result.itemId,
        similarProducts: enrichedSimilar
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

