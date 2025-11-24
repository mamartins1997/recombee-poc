export class Interaction {
  userId: string;
  itemId: string;
  interactionType: 'view' | 'purchase' | 'cart';
  timestamp: string;

  constructor(
    userId: string,
    itemId: string,
    interactionType: 'view' | 'purchase' | 'cart',
    timestamp: string | null = null
  ) {
    this.userId = userId;
    this.itemId = itemId;
    this.interactionType = interactionType;
    this.timestamp = timestamp || new Date().toISOString();
  }
}

