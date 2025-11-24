# POC - Sistema de Recomendação de Produtos Esportivos com Recombee

Esta é uma Proof of Concept (POC) de um sistema de recomendação de produtos esportivos utilizando o serviço Recombee. O projeto demonstra como integrar um sistema de recomendação em uma aplicação web completa, com backend em Node.js/TypeScript seguindo Clean Architecture e frontend em React/TypeScript com Material UI.

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Arquitetura](#arquitetura)
- [Tecnologias](#tecnologias)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Uso](#uso)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [API Endpoints](#api-endpoints)
- [Dados Mockados](#dados-mockados)

## 🎯 Visão Geral

A POC implementa um sistema completo de recomendação que inclui:

- **Backend**: API RESTful com arquitetura limpa (Clean Architecture) em TypeScript
- **Frontend**: Interface web moderna com React e TypeScript, usando Material UI
- **Integração Recombee**: Sistema de recomendação como serviço
- **Dados Mockados**: Catálogo de produtos esportivos em múltiplas categorias

### Funcionalidades

- ✅ Visualização de catálogo de produtos esportivos
- ✅ Sistema de recomendações personalizadas por usuário
- ✅ Recomendação de produtos similares
- ✅ Registro de interações (visualizações, compras, adições ao carrinho)
- ✅ Interface intuitiva para testar recomendações

## 🏗️ Arquitetura

### Backend - Clean Architecture

O backend segue os princípios da Clean Architecture, organizado em camadas:

```
backend/
├── src/
│   ├── domain/           # Camada de Domínio
│   │   ├── entities/     # Entidades de negócio
│   │   └── repositories/ # Interfaces de repositórios
│   ├── application/      # Camada de Aplicação
│   │   ├── useCases/     # Casos de uso
│   │   └── dtos/         # Data Transfer Objects
│   ├── infrastructure/   # Camada de Infraestrutura
│   │   ├── repositories/ # Implementações de repositórios
│   │   └── recombee/     # Cliente Recombee
│   └── presentation/     # Camada de Apresentação
│       ├── controllers/  # Controllers
│       └── routes/       # Rotas Express
├── data/                 # Dados mockados
└── scripts/              # Scripts utilitários
```

### Frontend - React + TypeScript + Material UI

Interface moderna e responsiva construída com:

- React 18 com TypeScript
- Material UI (MUI) 5
- Vite como build tool
- Axios para requisições HTTP
- TypeScript para type safety

## 🛠️ Tecnologias

### Backend
- **Node.js** - Runtime JavaScript
- **TypeScript** - Linguagem de programação com type safety
- **Express** - Framework web
- **Recombee API Client** - SDK oficial do Recombee
- **dotenv** - Gerenciamento de variáveis de ambiente
- **CORS** - Cross-Origin Resource Sharing
- **tsx** - Executor TypeScript para desenvolvimento

### Frontend
- **React** - Biblioteca UI
- **TypeScript** - Linguagem de programação com type safety
- **Material UI (MUI)** - Componentes de interface
- **Vite** - Build tool e dev server
- **Axios** - Cliente HTTP

### Serviços Externos
- **Recombee** - Sistema de recomendação como serviço

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 18 ou superior)
- **npm** ou **yarn**
- Conta no **Recombee** (gratuita em https://www.recombee.com/)

## 🚀 Instalação

1. **Clone o repositório** (ou navegue até o diretório do projeto)

2. **Instale as dependências do backend:**
```bash
cd backend
npm install
```

3. **Instale as dependências do frontend:**
```bash
cd ../frontend
npm install
```

## ⚙️ Configuração

### 1. Criar conta no Recombee

1. Acesse https://www.recombee.com/
2. Crie uma conta gratuita
3. Crie um novo database
4. Anote o **Database ID** e o **Secret Token**

### 2. Configurar variáveis de ambiente

No diretório `backend`, copie o arquivo de exemplo e configure:

```bash
cd backend
cp .env.example .env
```

Edite o arquivo `.env` e adicione suas credenciais:

```env
RECOMBEE_DATABASE_ID=seu-database-id
RECOMBEE_SECRET_TOKEN=seu-secret-token
PORT=3001
```

## 🎮 Uso

### 1. Popular o banco de dados Recombee

Primeiro, execute o script de seed para popular o Recombee com dados mockados:

```bash
cd backend
npm run seed
```

Este script irá:
- Criar usuários de exemplo
- Adicionar produtos esportivos ao catálogo
- Registrar interações históricas simuladas

### 2. Compilar o backend (TypeScript)

```bash
cd backend
npm run build
```

### 3. Iniciar o servidor backend

```bash
cd backend
npm start
# ou para desenvolvimento com auto-reload (compila automaticamente):
npm run dev
```

O backend estará rodando em `http://localhost:3001`

### 4. Iniciar o servidor frontend

Em um novo terminal:

```bash
cd frontend
npm run dev
```

O frontend estará rodando em `http://localhost:3000`

### 5. Acessar a aplicação

Abra seu navegador em `http://localhost:3000`

## 📁 Estrutura do Projeto

```
poc-recombee-produtos-esportivos/
├── backend/
│   ├── src/
│   │   ├── domain/
│   │   │   ├── entities/
│   │   │   │   ├── Product.ts
│   │   │   │   ├── User.ts
│   │   │   │   └── Interaction.ts
│   │   │   └── repositories/
│   │   │       └── IRecombeeRepository.ts
│   │   ├── application/
│   │   │   ├── useCases/
│   │   │   │   ├── GetRecommendations.ts
│   │   │   │   ├── GetSimilarProducts.ts
│   │   │   │   └── RegisterInteraction.ts
│   │   │   └── dtos/
│   │   │       └── ProductDTO.ts
│   │   ├── infrastructure/
│   │   │   ├── repositories/
│   │   │   │   └── RecombeeRepository.ts
│   │   │   └── recombee/
│   │   │       └── RecombeeClient.ts
│   │   └── presentation/
│   │       ├── controllers/
│   │       │   ├── ProductController.ts
│   │       │   ├── RecommendationController.ts
│   │       │   └── InteractionController.ts
│   │       └── routes/
│   │           └── index.ts
│   ├── data/
│   │   └── mockData.ts
│   ├── scripts/
│   │   └── seedData.ts
│   ├── dist/              # Arquivos compilados (gerado após build)
│   ├── server.ts
│   ├── tsconfig.json      # Configuração TypeScript
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.tsx
│   │   │   ├── ProductList.tsx
│   │   │   ├── Recommendations.tsx
│   │   │   ├── SimilarProducts.tsx
│   │   │   └── UserActions.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── theme.ts
│   ├── index.html
│   ├── vite.config.ts     # Configuração Vite em TypeScript
│   ├── tsconfig.json      # Configuração TypeScript
│   ├── tsconfig.node.json # Configuração TypeScript para Node
│   └── package.json
└── README.md
```

## 🔌 API Endpoints

### Produtos

- `GET /api/products` - Lista todos os produtos
- `GET /api/products/:id` - Obtém um produto específico

### Recomendações

- `GET /api/recommendations/user/:userId` - Obtém recomendações para um usuário
  - Query params: `count` (padrão: 10), `scenario` (padrão: 'default')
- `GET /api/recommendations/similar/:itemId` - Obtém produtos similares
  - Query params: `count` (padrão: 10), `scenario` (padrão: 'default')

### Interações

- `POST /api/interactions` - Registra uma interação
  - Body: `{ userId, itemId, interactionType, timestamp? }`
  - `interactionType`: 'view', 'purchase', ou 'cart'

### Health Check

- `GET /health` - Verifica se o servidor está rodando

## 📊 Dados Mockados

A POC inclui dados mockados de:

### Produtos (20 itens)

- **Tênis** (5): Nike Air Max, Adidas Ultraboost, Nike LeBron, Adidas Predator, Puma RS-X
- **Roupas** (5): Camisetas, Shorts, Leggings, Jaquetas, Tops
- **Equipamentos** (5): Halteres, Bolas, Raquetes, Cordas, Kettlebells
- **Acessórios** (5): Garrafas, Mochilas, Relógios, Toalhas, Caneleiras

### Usuários (5)

- user-001: João Silva
- user-002: Maria Santos
- user-003: Pedro Oliveira
- user-004: Ana Costa
- user-005: Carlos Ferreira

### Interações

Cada usuário possui interações históricas simuladas que demonstram diferentes perfis de interesse.

## 🧪 Testando a POC

1. **Visualizar produtos**: Navegue pela aba "Catálogo"
2. **Ver recomendações**: Acesse a aba "Recomendações" e selecione um usuário
3. **Registrar interações**: Use a aba "Interações" para simular ações do usuário
4. **Produtos similares**: Na aba "Produtos Similares", insira um ID de produto

### Exemplo de Fluxo

1. Acesse a aba "Interações"
2. Registre algumas interações (ex: user-001 visualizou tenis-001, comprou roupas-001)
3. Vá para a aba "Recomendações"
4. Selecione o usuário user-001
5. Veja as recomendações personalizadas baseadas nas interações

## 📚 Recursos Adicionais

- [Documentação Recombee](https://docs.recombee.com/)
- [Recombee API Reference](https://docs.recombee.com/api-reference.html)
- [Material UI Documentation](https://mui.com/)


