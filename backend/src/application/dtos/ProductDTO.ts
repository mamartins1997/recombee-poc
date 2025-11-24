import { Product } from '../../domain/entities/Product.js';

export class ProductDTO {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  description: string;
  tags: string[];

  constructor(product: Product | {
    id: string;
    name: string;
    category: string;
    brand: string;
    price: number;
    description: string;
    tags: string[];
  }) {
    this.id = product.id;
    this.name = product.name;
    this.category = product.category;
    this.brand = product.brand;
    this.price = product.price;
    this.description = product.description;
    this.tags = product.tags;
  }

  static fromRecombee(itemId: string, properties: Record<string, string | number>): ProductDTO {
    return new ProductDTO({
      id: itemId,
      name: (properties.name as string) || '',
      category: (properties.category as string) || '',
      brand: (properties.brand as string) || '',
      price: (properties.price as number) || 0,
      description: (properties.description as string) || '',
      tags: properties.tags ? (properties.tags as string).split(',') : []
    });
  }
}

