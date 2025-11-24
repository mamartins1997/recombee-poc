export interface IRecombeeRepository {
  addItem(itemId: string, properties: Record<string, string | number>): Promise<{ success: boolean; itemId: string }>;
  setItemValues(itemId: string, properties: Record<string, string | number>): Promise<{ success: boolean; itemId: string }>;
  addUser(userId: string): Promise<{ success: boolean; userId: string }>;
  addDetailView(userId: string, itemId: string, timestamp?: string | null): Promise<{ success: boolean }>;
  addPurchase(userId: string, itemId: string, timestamp?: string | null): Promise<{ success: boolean }>;
  addCartAddition(userId: string, itemId: string, timestamp?: string | null): Promise<{ success: boolean }>;
  recommendItemsToUser(userId: string, count: number, scenario?: string): Promise<Array<{ id: string; values?: { score?: number } }>>;
  recommendItemsToItem(itemId: string, count: number, scenario?: string, targetUserId?: string | null): Promise<Array<{ id: string; values?: { score?: number } }>>;
}

