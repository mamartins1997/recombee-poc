import { Request, Response } from 'express';
import { mockProducts } from '../../../data/mockData.js';
import { ProductDTO } from '../../application/dtos/ProductDTO.js';

export class ProductController {
  getAllProducts(req: Request, res: Response): void {
    try {
      const products = mockProducts.map(product => new ProductDTO(product));
      res.json({
        success: true,
        count: products.length,
        products
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      res.status(500).json({
        success: false,
        error: errorMessage
      });
    }
  }

  getProductById(req: Request, res: Response): void {
    try {
      const { id } = req.params;
      const product = mockProducts.find(p => p.id === id);
      
      if (!product) {
        res.status(404).json({
          success: false,
          error: 'Product not found'
        });
        return;
      }

      res.json({
        success: true,
        product: new ProductDTO(product)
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

