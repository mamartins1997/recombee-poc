import { IRecombeeRepository } from '../../domain/repositories/IRecombeeRepository.js';
import { RecombeeClient } from '../recombee/RecombeeClient.js';
import rqs from 'recombee-api-client';

const { requests } = rqs as { requests: any };

export class RecombeeRepository implements IRecombeeRepository {
  private recombeeClient: RecombeeClient;
  private client: ReturnType<RecombeeClient['getClient']>;

  constructor(databaseId: string, secretToken: string) {
    this.recombeeClient = new RecombeeClient(databaseId, secretToken);
    this.client = this.recombeeClient.getClient();
  }

  async addItemProperty(propertyName: string, propertyType: 'string' | 'int' | 'double' | 'boolean' | 'set' | 'image' | 'timestamp'): Promise<{ success: boolean }> {
    try {
      const request = new requests.AddItemProperty(propertyName, propertyType);
      await this.client.send(request);
      return { success: true };
    } catch (error: any) {
      const errorMessage = error?.message || error?.toString() || 'Unknown error';
      // Ignora erro se a propriedade já existe
      if (errorMessage.includes('already exists') || 
          errorMessage.includes('already exist') ||
          errorMessage.includes('already defined') ||
          (error?.response?.status === 409)) {
        return { success: true };
      }
      throw new Error(`Failed to add item property: ${errorMessage}`);
    }
  }

  async addItem(itemId: string, properties: Record<string, string | number>): Promise<{ success: boolean; itemId: string }> {
    try {
      const request = new requests.SetItemValues(itemId, properties, {
        cascadeCreate: true
      });
      await this.client.send(request);
      return { success: true, itemId };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Failed to add item: ${errorMessage}`);
    }
  }

  async setItemValues(itemId: string, properties: Record<string, string | number>): Promise<{ success: boolean; itemId: string }> {
    return this.addItem(itemId, properties);
  }

  async addUserProperty(propertyName: string, propertyType: 'string' | 'int' | 'double' | 'boolean' | 'set' | 'image' | 'timestamp'): Promise<{ success: boolean }> {
    try {
      const request = new requests.AddUserProperty(propertyName, propertyType);
      await this.client.send(request);
      return { success: true };
    } catch (error: any) {
      const errorMessage = error?.message || error?.toString() || 'Unknown error';
      // Ignora erro se a propriedade já existe
      if (errorMessage.includes('already exists') || 
          errorMessage.includes('already exist') ||
          errorMessage.includes('already defined') ||
          (error?.response?.status === 409)) {
        return { success: true };
      }
      throw new Error(`Failed to add user property: ${errorMessage}`);
    }
  }

  async addUser(userId: string, properties?: Record<string, string | number>): Promise<{ success: boolean; userId: string }> {
    try {
      const request = new requests.SetUserValues(userId, properties || {}, {
        cascadeCreate: true
      });
      await this.client.send(request);
      return { success: true, userId };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Failed to add user: ${errorMessage}`);
    }
  }

  async addDetailView(userId: string, itemId: string, timestamp: string | null = null): Promise<{ success: boolean }> {
    try {
      const request = new requests.AddDetailView(userId, itemId, {
        timestamp: timestamp || new Date().toISOString()
      });
      await this.client.send(request);
      return { success: true };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Failed to add detail view: ${errorMessage}`);
    }
  }

  async addPurchase(userId: string, itemId: string, timestamp: string | null = null): Promise<{ success: boolean }> {
    try {
      const request = new requests.AddPurchase(userId, itemId, {
        timestamp: timestamp || new Date().toISOString()
      });
      await this.client.send(request);
      return { success: true };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Failed to add purchase: ${errorMessage}`);
    }
  }

  async addCartAddition(userId: string, itemId: string, timestamp: string | null = null): Promise<{ success: boolean }> {
    try {
      const request = new requests.AddCartAddition(userId, itemId, {
        timestamp: timestamp || new Date().toISOString()
      });
      await this.client.send(request);
      return { success: true };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Failed to add cart addition: ${errorMessage}`);
    }
  }

  async recommendItemsToUser(
    userId: string,
    count: number,
    scenario: string = 'default'
  ): Promise<Array<{ id: string; values?: { score?: number } }>> {
    try {
      const request = new requests.RecommendItemsToUser(userId, count, {
        scenario: scenario
      });
      const response = await this.client.send(request) as { recomms?: Array<{ id: string; values?: { score?: number } }> };
      return response.recomms || [];
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Failed to get recommendations: ${errorMessage}`);
    }
  }

  async recommendItemsToItem(
    itemId: string,
    count: number,
    scenario: string = 'ItemToItem',
    targetUserId: string | null = null
  ): Promise<Array<{ id: string; values?: { score?: number } }>> {
    try {
      // RecommendItemsToItem requires: itemId, targetUserId (can be null), count, optional
      const request = new requests.RecommendItemsToItem(itemId, targetUserId as any, count, {
        scenario: scenario
      });
      const response = await this.client.send(request) as { recomms?: Array<{ id: string; values?: { score?: number } }> };
      return response.recomms || [];
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Failed to get similar items: ${errorMessage}`);
    }
  }
}

