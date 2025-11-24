import rqs from 'recombee-api-client';

const { ApiClient } = rqs as { ApiClient: new (databaseId: string, secretToken: string) => any };

export class RecombeeClient {
  private client: InstanceType<typeof ApiClient>;

  constructor(databaseId: string, secretToken: string) {
    this.client = new ApiClient(databaseId, secretToken);
  }

  getClient(): InstanceType<typeof ApiClient> {
    return this.client;
  }
}

