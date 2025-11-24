import { Product } from '../src/domain/entities/Product.js';
import { User } from '../src/domain/entities/User.js';

export const mockProducts: Product[] = [
  // Tênis
  new Product('tenis-001', 'Nike Air Max 270', 'Tênis', 'Nike', 899.90, 'Tênis de corrida com tecnologia Air Max', ['corrida', 'casual', 'conforto']),
  new Product('tenis-002', 'Adidas Ultraboost 22', 'Tênis', 'Adidas', 999.90, 'Tênis premium para corrida de longa distância', ['corrida', 'performance', 'premium']),
  new Product('tenis-003', 'Nike LeBron 19', 'Tênis', 'Nike', 1299.90, 'Tênis de basquete com tecnologia de impacto', ['basquete', 'performance', 'proteção']),
  new Product('tenis-004', 'Adidas Predator Freak', 'Tênis', 'Adidas', 799.90, 'Chuteira de futebol com tecnologia de controle', ['futebol', 'campo', 'controle']),
  new Product('tenis-005', 'Puma RS-X', 'Tênis', 'Puma', 599.90, 'Tênis casual esportivo com design retrô', ['casual', 'lifestyle', 'retro']),
  
  // Roupas
  new Product('roupa-001', 'Camiseta Nike Dri-FIT', 'Roupas', 'Nike', 149.90, 'Camiseta esportiva com tecnologia de secagem rápida', ['camiseta', 'treino', 'seca-rapido']),
  new Product('roupa-002', 'Short Adidas Essentials', 'Roupas', 'Adidas', 119.90, 'Short confortável para treinos e corridas', ['short', 'treino', 'conforto']),
  new Product('roupa-003', 'Legging Nike Pro', 'Roupas', 'Nike', 199.90, 'Legging de compressão para treinos intensos', ['legging', 'compressão', 'treino']),
  new Product('roupa-004', 'Jaqueta Adidas Windbreaker', 'Roupas', 'Adidas', 299.90, 'Jaqueta corta-vento para atividades ao ar livre', ['jaqueta', 'corta-vento', 'outdoor']),
  new Product('roupa-005', 'Top Esportivo Nike Swoosh', 'Roupas', 'Nike', 129.90, 'Top esportivo com suporte para atividades físicas', ['top', 'suporte', 'treino']),
  
  // Equipamentos
  new Product('equip-001', 'Halteres Ajustáveis 20kg', 'Equipamentos', 'ProForm', 399.90, 'Par de halteres ajustáveis de 2,5kg a 10kg cada', ['pesos', 'musculação', 'ajustável']),
  new Product('equip-002', 'Bola de Basquete Spalding', 'Equipamentos', 'Spalding', 199.90, 'Bola oficial de basquete tamanho 7', ['bola', 'basquete', 'oficial']),
  new Product('equip-003', 'Raquete de Tênis Wilson', 'Equipamentos', 'Wilson', 599.90, 'Raquete profissional de tênis com tecnologia Pro Staff', ['raquete', 'tênis', 'profissional']),
  new Product('equip-004', 'Corda de Pular Speed', 'Equipamentos', 'Speed', 49.90, 'Corda de pular ajustável para treino cardiovascular', ['corda', 'cardio', 'treino']),
  new Product('equip-005', 'Kettlebell 16kg', 'Equipamentos', 'ProForm', 249.90, 'Kettlebell de ferro fundido para treino funcional', ['kettlebell', 'funcional', 'peso']),
  
  // Acessórios
  new Product('acess-001', 'Garrafa Térmica 750ml', 'Acessórios', 'Nike', 89.90, 'Garrafa térmica esportiva com isolamento térmico', ['garrafa', 'hidratação', 'térmica']),
  new Product('acess-002', 'Mochila Esportiva Adidas', 'Acessórios', 'Adidas', 299.90, 'Mochila com compartimento para tênis e equipamentos', ['mochila', 'transporte', 'organização']),
  new Product('acess-003', 'Relógio Esportivo Garmin', 'Acessórios', 'Garmin', 1299.90, 'Smartwatch com GPS e monitoramento de atividades', ['relógio', 'smartwatch', 'gps']),
  new Product('acess-004', 'Toalha de Microfibra', 'Acessórios', 'Nike', 39.90, 'Toalha esportiva de microfibra de secagem rápida', ['toalha', 'microfibra', 'seca-rapido']),
  new Product('acess-005', 'Caneleira de Proteção', 'Acessórios', 'Nike', 79.90, 'Caneleira esportiva com proteção para canela', ['proteção', 'futebol', 'segurança'])
];

export const mockUsers: User[] = [
  new User('user-001', 'João Silva', 'joao@example.com'),
  new User('user-002', 'Maria Santos', 'maria@example.com'),
  new User('user-003', 'Pedro Oliveira', 'pedro@example.com'),
  new User('user-004', 'Ana Costa', 'ana@example.com'),
  new User('user-005', 'Carlos Ferreira', 'carlos@example.com')
];

// Interações históricas simuladas
export interface MockInteraction {
  userId: string;
  itemId: string;
  type: 'view' | 'purchase' | 'cart';
  timestamp: string;
}

export const mockInteractions: MockInteraction[] = [
  // User 001 - interessado em tênis e roupas
  { userId: 'user-001', itemId: 'tenis-001', type: 'purchase', timestamp: '2024-01-15T10:00:00Z' },
  { userId: 'user-001', itemId: 'tenis-002', type: 'view', timestamp: '2024-01-16T14:30:00Z' },
  { userId: 'user-001', itemId: 'roupa-001', type: 'purchase', timestamp: '2024-01-17T09:15:00Z' },
  { userId: 'user-001', itemId: 'roupa-003', type: 'cart', timestamp: '2024-01-18T11:20:00Z' },
  
  // User 002 - interessado em equipamentos
  { userId: 'user-002', itemId: 'equip-001', type: 'purchase', timestamp: '2024-01-10T08:00:00Z' },
  { userId: 'user-002', itemId: 'equip-002', type: 'view', timestamp: '2024-01-12T15:45:00Z' },
  { userId: 'user-002', itemId: 'equip-004', type: 'purchase', timestamp: '2024-01-14T10:30:00Z' },
  { userId: 'user-002', itemId: 'equip-005', type: 'view', timestamp: '2024-01-19T16:00:00Z' },
  
  // User 003 - interessado em acessórios e tênis
  { userId: 'user-003', itemId: 'acess-003', type: 'purchase', timestamp: '2024-01-08T12:00:00Z' },
  { userId: 'user-003', itemId: 'tenis-001', type: 'view', timestamp: '2024-01-09T13:30:00Z' },
  { userId: 'user-003', itemId: 'acess-001', type: 'purchase', timestamp: '2024-01-11T09:00:00Z' },
  { userId: 'user-003', itemId: 'acess-002', type: 'cart', timestamp: '2024-01-13T14:15:00Z' },
  
  // User 004 - interessado em roupas
  { userId: 'user-004', itemId: 'roupa-001', type: 'purchase', timestamp: '2024-01-05T10:00:00Z' },
  { userId: 'user-004', itemId: 'roupa-002', type: 'purchase', timestamp: '2024-01-06T11:00:00Z' },
  { userId: 'user-004', itemId: 'roupa-003', type: 'view', timestamp: '2024-01-07T15:00:00Z' },
  { userId: 'user-004', itemId: 'roupa-005', type: 'purchase', timestamp: '2024-01-08T09:30:00Z' },
  
  // User 005 - interessado em tênis de basquete
  { userId: 'user-005', itemId: 'tenis-003', type: 'purchase', timestamp: '2024-01-12T16:00:00Z' },
  { userId: 'user-005', itemId: 'equip-002', type: 'purchase', timestamp: '2024-01-13T10:00:00Z' },
  { userId: 'user-005', itemId: 'tenis-001', type: 'view', timestamp: '2024-01-14T11:30:00Z' }
];

