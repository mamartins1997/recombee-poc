import axios, { AxiosInstance } from 'axios';

const api: AxiosInstance = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  description: string;
  tags: string[];
}

export interface Recommendation {
  itemId: string;
  score: number;
  product: Product | null;
}

export interface RecommendationResponse {
  success: boolean;
  userId: string;
  recommendations: Recommendation[];
}

export interface SimilarProduct {
  itemId: string;
  score: number;
  product: Product | null;
}

export interface SimilarProductsResponse {
  success: boolean;
  itemId: string;
  similarProducts: SimilarProduct[];
}

export interface ProductsResponse {
  success: boolean;
  count: number;
  products: Product[];
}

export interface ProductResponse {
  success: boolean;
  product: Product;
}

export type InteractionType = 'view' | 'purchase' | 'cart';

export interface InteractionRequest {
  userId: string;
  itemId: string;
  interactionType: InteractionType;
  timestamp?: string | null;
}

export const productService = {
  getAll: (): Promise<{ data: ProductsResponse }> => api.get('/products'),
  getById: (id: string): Promise<{ data: ProductResponse }> => api.get(`/products/${id}`),
};

export const recommendationService = {
  getForUser: (userId: string, count: number = 10, scenario: string = 'default'): Promise<{ data: RecommendationResponse }> => 
    api.get(`/recommendations/user/${userId}`, { params: { count, scenario } }),
  getSimilar: (itemId: string, count: number = 10, scenario: string = 'default'): Promise<{ data: SimilarProductsResponse }> => 
    api.get(`/recommendations/similar/${itemId}`, { params: { count, scenario } }),
};

export const interactionService = {
  register: (userId: string, itemId: string, interactionType: InteractionType, timestamp: string | null = null): Promise<{ data: { success: boolean } }> =>
    api.post('/interactions', {
      userId,
      itemId,
      interactionType,
      timestamp,
    } as InteractionRequest),
};

export default api;

