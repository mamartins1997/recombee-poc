export class Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  description: string;
  tags: string[];

  constructor(
    id: string,
    name: string,
    category: string,
    brand: string,
    price: number,
    description: string,
    tags: string[] = []
  ) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.brand = brand;
    this.price = price;
    this.description = description;
    this.tags = tags;
  }

  toRecombeeProperties(): Record<string, string | number> {
    return {
      name: this.name,
      category: this.category,
      brand: this.brand,
      price: this.price,
      description: this.description,
      tags: this.tags.join(',')
    };
  }
}

