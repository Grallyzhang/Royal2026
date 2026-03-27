import { PrismaClient } from './app/prisma-client2/index.js';
import shopify from './app/shopify.server.js';

const prisma = new PrismaClient();

async function test() {
  const shop = 'grallytec.myshopify.com';
  const { admin } = await shopify.unauthenticated.admin(shop);
  
  const basicCodeDiscount = {
    title: "Loyalty Reward",
    code: "LOV-TEST-123",
    startsAt: new Date().toISOString(),
    customerSelection: {
      customers: {
        add: ["gid://shopify/Customer/7581534060858"] // Need a valid customer ID or just test the format
      }
    },
    customerGets: {
      value: { discountAmount: { amount: 10, appliesOnEachItem: false } },
      items: {
        all: true
      }
    },
    usageLimit: 1,
    appliesOncePerCustomer: true
  };

  try {
    const response = await admin.graphql(`
      mutation discountCodeBasicCreate($basicCodeDiscount: DiscountCodeBasicInput!) {
        discountCodeBasicCreate(basicCodeDiscount: $basicCodeDiscount) {
          userErrors {
            field
            message
          }
        }
      }
    `, {
      variables: { basicCodeDiscount }
    });

    const responseJson = await response.json();
    console.log("Discount creation response:", JSON.stringify(responseJson, null, 2));
  } catch (err) {
    console.error("Error:", err);
  }
}

test().finally(() => prisma.$disconnect());
