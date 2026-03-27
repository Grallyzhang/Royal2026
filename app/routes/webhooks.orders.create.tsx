import type { ActionFunctionArgs } from "react-router";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";

export const action = async ({ request }: ActionFunctionArgs) => {
  const { payload, session, topic, shop, admin } = await authenticate.webhook(request);
  console.log(`Received ${topic} webhook for ${shop}`);

  if (topic === "ORDERS_CREATE") {
    const order = payload as any;
    
    // Check if there is a referral ID in note attributes
    const referralAttr = order.note_attributes?.find((attr: any) => attr.name === "Referral_ID");
    const refId = referralAttr?.value;

    if (refId) {
      console.log(`Processing referral reward for referrer: ${refId}, order: ${order.id}`);
      
      // Look up settings
      const settings = await prisma.referralSetting.findUnique({
        where: { shop }
      });

      if (settings && settings.status === "enabled" && settings.referrerReward) {
        const reward = JSON.parse(settings.referrerReward);
        const globalRefId = `gid://shopify/Customer/${refId}`;

        // Verify if referrer exists (Optional, could just trust the ID)
        let referrer = await prisma.customer.findUnique({
          where: { id: globalRefId }
        });

        if (!referrer) {
           referrer = await prisma.customer.create({
             data: { id: globalRefId, shop, points: 0, lifetimePoints: 0 }
           });
        }

        if (reward.type === "BONUS_POINTS") {
          const points = reward.value.points || 100;
          
          // Check if already rewarded for this order
          const existingTx = await prisma.pointTransaction.findFirst({
            where: {
              customerId: globalRefId,
              type: "EARN",
              description: `Referral for order ${order.id}`
            }
          });

          if (!existingTx) {
            await prisma.pointTransaction.create({
              data: {
                customerId: globalRefId,
                shop,
                amount: points,
                type: "EARN",
                description: `Referral for order ${order.id}`
              }
            });

            await prisma.customer.update({
              where: { id: globalRefId },
              data: { 
                points: { increment: points },
                lifetimePoints: { increment: points }
              }
            });
            console.log(`Granted ${points} points to referrer ${refId}`);
          }
        } else if (reward.type === "AMOUNT_DISCOUNT" || reward.type === "PERCENTAGE_OFF" || reward.type === "FREE_SHIPPING") {
          // If the reward is a discount, generate a discount code via Admin API
          // Since it's a background job, we use offline session via authenticate.webhook
          if (session && admin) {
            try {
              const randomStr = Math.random().toString(36).substring(2, 8).toUpperCase();
              const discountCode = `REWARD-${randomStr}`;

              let discountValue = { discountAmount: { amount: reward.value.amount || 10, appliesOnEachItem: false } };
              if (reward.type === "PERCENTAGE_OFF") {
                discountValue = { percentage: (reward.value.percentage || 10) / 100 } as any;
              } else if (reward.type === "FREE_SHIPPING") {
                discountValue = { percentage: 1.0 } as any; 
              }

              const basicCodeDiscount = {
                title: "Referral Reward",
                code: discountCode,
                startsAt: new Date().toISOString(),
                customerSelection: {
                  customers: {
                    add: [globalRefId]
                  }
                },
                customerGets: {
                  value: discountValue,
                  items: { all: true }
                },
                usageLimit: 1,
                appliesOncePerCustomer: true
              };

              const response = await admin.graphql(`
                mutation discountCodeBasicCreate($basicCodeDiscount: DiscountCodeBasicInput!) {
                  discountCodeBasicCreate(basicCodeDiscount: $basicCodeDiscount) {
                    userErrors { field message }
                  }
                }
              `, { variables: { basicCodeDiscount } });

              const responseJson = await response.json();
              console.log("Created discount code for referrer:", responseJson);
            } catch (err) {
              console.error("Failed to generate discount code for referrer:", err);
            }
          }
        }
      }
    }
  }

  return new Response();
};
