import dotenv from 'dotenv';
import { RecombeeRepository } from '../src/infrastructure/repositories/RecombeeRepository.js';
import { mockProducts, mockUsers, mockInteractions } from '../data/mockData.js';

dotenv.config();

const databaseId = process.env.RECOMBEE_DATABASE_ID;
const secretToken = process.env.RECOMBEE_SECRET_TOKEN;

if (!databaseId || !secretToken) {
  console.error('Error: RECOMBEE_DATABASE_ID and RECOMBEE_SECRET_TOKEN must be set in .env file');
  process.exit(1);
}

const repository = new RecombeeRepository(databaseId, secretToken);

async function seedData(): Promise<void> {
  console.log('Starting to seed Recombee database...\n');

  try {
    // 1. Create item properties
    console.log('Creating item properties...');
    const itemProperties = [
      { name: 'name', type: 'string' as const },
      { name: 'category', type: 'string' as const },
      { name: 'brand', type: 'string' as const },
      { name: 'price', type: 'double' as const },
      { name: 'description', type: 'string' as const },
      { name: 'tags', type: 'string' as const }
    ];

    for (const prop of itemProperties) {
      try {
        await repository.addItemProperty(prop.name, prop.type);
        console.log(`✓ Property created: ${prop.name} (${prop.type})`);
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        // Ignora se a propriedade já existe
        if (errorMessage.includes('already exists') || errorMessage.includes('already exist')) {
          console.log(`✓ Property already exists: ${prop.name}`);
        } else {
          console.error(`✗ Failed to create property ${prop.name}: ${errorMessage}`);
        }
      }
    }
    console.log(`\n✓ Item properties configured\n`);

    // 2. Create user properties
    console.log('Creating user properties...');
    const userProperties = [
      { name: 'name', type: 'string' as const },
      { name: 'email', type: 'string' as const }
    ];

    for (const prop of userProperties) {
      try {
        await repository.addUserProperty(prop.name, prop.type);
        console.log(`✓ Property created: ${prop.name} (${prop.type})`);
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        // Ignora se a propriedade já existe
        if (errorMessage.includes('already exists') || errorMessage.includes('already exist')) {
          console.log(`✓ Property already exists: ${prop.name}`);
        } else {
          console.error(`✗ Failed to create property ${prop.name}: ${errorMessage}`);
        }
      }
    }
    console.log(`\n✓ User properties configured\n`);

    // 3. Add users
    console.log('Adding users...');
    for (const user of mockUsers) {
      await repository.addUser(user.id, {
        name: user.name,
        email: user.email
      });
      console.log(`✓ User added: ${user.id} - ${user.name}`);
    }
    console.log(`\n✓ ${mockUsers.length} users added\n`);

    // 4. Add products
    console.log('Adding products...');
    for (const product of mockProducts) {
      const properties = product.toRecombeeProperties();
      await repository.addItem(product.id, properties);
      console.log(`✓ Product added: ${product.id} - ${product.name}`);
    }
    console.log(`\n✓ ${mockProducts.length} products added\n`);

    // 5. Add interactions
    console.log('Adding interactions...');
    let interactionCount = 0;
    for (const interaction of mockInteractions) {
      try {
        switch (interaction.type) {
          case 'view':
            await repository.addDetailView(interaction.userId, interaction.itemId, interaction.timestamp);
            break;
          case 'purchase':
            await repository.addPurchase(interaction.userId, interaction.itemId, interaction.timestamp);
            break;
          case 'cart':
            await repository.addCartAddition(interaction.userId, interaction.itemId, interaction.timestamp);
            break;
        }
        interactionCount++;
        console.log(`✓ Interaction added: ${interaction.userId} ${interaction.type} ${interaction.itemId}`);
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        console.error(`✗ Failed to add interaction: ${errorMessage}`);
      }
    }
    console.log(`\n✓ ${interactionCount} interactions added\n`);

    console.log('✅ Database seeding completed successfully!');
    console.log('\nYou can now start using the API to get recommendations.');
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('❌ Error seeding database:', errorMessage);
    process.exit(1);
  }
}

seedData();

