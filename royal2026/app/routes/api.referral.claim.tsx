import { data } from "react-router";
import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import prisma from "../db.server";
import { unauthenticated } from "../shopify.server";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders });
  }
  return new Response("Method not allowed", { status: 405 });
};

export const action = async ({ request }: ActionFunctionArgs) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  try {
    const body = await request.json();
    const { ref, shop } = body;

    if (!ref || !shop) {
      return data({ error: "Missing ref or shop" }, { status: 400, headers: corsHeaders });
    }

    const settings = await prisma.referralSetting.findUnique({
      where: { shop }
    });

    if (!settings || settings.status !== "enabled") {
      return data({ error: "Referral program is not active" }, { status: 400, headers: corsHeaders });
    }

    // Default generic response if no specific reward is set
    let discountCode = "";
    let rewardMessage = "Welcome! You've been invited.";

    if (settings.friendReward) {
      const reward = JSON.parse(settings.friendReward);
      const val = reward.value;

      // Connect to Shopify Admin API to generate a unique code for the friend
      const { admin } = await unauthenticated.admin(shop);
      
      const randomStr = Math.random().toString(36).substring(2, 8).toUpperCase();
      discountCode = `FRIEND-${randomStr}`;

      let discountValue = { discountAmount: { amount: val.amount || 10, appliesOnEachItem: false } };
      if (reward.type === "PERCENTAGE_OFF") {
        discountValue = { percentage: (val.percentage || 10) / 100 } as any;
        rewardMessage = `Welcome! Enjoy ${val.percentage}% off your first order.`;
      } else if (reward.type === "AMOUNT_DISCOUNT") {
        rewardMessage = `Welcome! Enjoy $${val.amount} off your first order.`;
      } else if (reward.type === "FREE_SHIPPING") {
        discountValue = { percentage: 1.0 } as any; // Temporary mapping for free shipping
        rewardMessage = `Welcome! Enjoy Free Shipping on your first order.`;
      } else if (reward.type === "BONUS_POINTS") {
        rewardMessage = `Welcome! You will earn ${val.points} points upon completing your first order.`;
      }

      const basicCodeDiscount = {
        title: "Referral Friend Reward",
        code: discountCode,
        startsAt: new Date().toISOString(),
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
      const errors = responseJson?.data?.discountCodeBasicCreate?.userErrors || [];
      if (errors.length > 0) {
        console.error("Discount creation errors:", errors);
        return data({ error: "Failed to create discount" }, { status: 500, headers: corsHeaders });
      }
    }

    return data({ 
      success: true, 
      discountCode,
      message: rewardMessage
    }, { headers: corsHeaders });

  } catch (error) {
    console.error("Error claiming referral:", error);
    return data({ error: "Internal server error" }, { status: 500, headers: corsHeaders });
  }
};
