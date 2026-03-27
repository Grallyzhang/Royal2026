import { data } from "react-router";
import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import prisma from "../db.server";
import { authenticate, unauthenticated } from "../shopify.server";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders,
    });
  }
  return new Response("Method not allowed", { status: 405 });
};

export const action = async ({ request }: ActionFunctionArgs) => {
  // Handle CORS preflight
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders,
    });
  }

  if (request.method !== "POST") {
    return data({ error: "Method not allowed" }, { 
      status: 405,
      headers: { "Access-Control-Allow-Origin": "*" }
    });
  }

  try {
    const body = await request.json();
    const { customerId, shop, ruleId, pointsCost, discountCode } = body;

    if (!customerId || !shop || !pointsCost || !discountCode) {
      return data({ error: "Missing required fields" }, { 
        status: 400,
        headers: { "Access-Control-Allow-Origin": "*" }
      });
    }

    const numericId = customerId.replace("gid://shopify/Customer/", "");
    const globalId = `gid://shopify/Customer/${numericId}`;

    const customer = await prisma.customer.findUnique({
      where: { id: globalId }
    });

    if (!customer || customer.points < parseInt(pointsCost, 10)) {
      return data({ error: "Not enough points" }, { 
        status: 400,
        headers: { "Access-Control-Allow-Origin": "*" }
      });
    }

    // Deduct points
    await prisma.customer.update({
      where: { id: globalId },
      data: { points: customer.points - parseInt(pointsCost, 10) }
    });

    // Record transaction
    const transaction = await prisma.pointTransaction.create({
      data: {
        customerId: globalId,
        shop,
        amount: -parseInt(pointsCost, 10),
        type: "REDEEM",
        description: discountCode,
      }
    });

    // Create discount code via Shopify Admin API
    const { admin } = await unauthenticated.admin(shop);
    
    // Default discount setup
    let discountAmount = 10;
    let discountType = "FIXED_AMOUNT"; // or "PERCENTAGE"
    
    // In a real app, you would fetch ProgramSetting and find the rule by ruleId to get the exact discount amount.
    const programSetting = await prisma.programSetting.findUnique({ where: { shop } });
    if (programSetting && programSetting.waysToRedeem) {
      try {
        const rules = JSON.parse(programSetting.waysToRedeem);
        const rule = rules.find((r: any) => r.id === ruleId);
        if (rule && rule.settings) {
           if (rule.type === "AMOUNT_DISCOUNT" && rule.settings.discountAmount) {
              discountAmount = rule.settings.discountAmount;
              discountType = "FIXED_AMOUNT";
           } else if (rule.type === "PERCENTAGE_OFF" && rule.settings.discountAmount) {
              discountAmount = rule.settings.discountAmount / 100; // e.g. 0.1 for 10%
              discountType = "PERCENTAGE";
           }
        }
      } catch (e) {
        console.error("Error parsing waysToRedeem", e);
      }
    }

    const basicCodeDiscount = {
      title: "Loyalty Reward",
      code: discountCode,
      startsAt: new Date().toISOString(),
      customerSelection: {
        customers: {
          add: [globalId]
        }
      },
      customerGets: {
        value: discountType === "PERCENTAGE" 
          ? { percentage: discountAmount }
          : { discountAmount: { amount: String(discountAmount), appliesOnEachItem: false } },
        items: {
          all: true
        }
      },
      usageLimit: 1,
      appliesOncePerCustomer: true
    };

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
    console.log("Discount creation response:", JSON.stringify(responseJson));

    const userErrors = responseJson.data?.discountCodeBasicCreate?.userErrors;
    if (userErrors && userErrors.length > 0) {
      console.error("User errors creating discount:", userErrors);
      // Rollback transaction and points
      await prisma.customer.update({
        where: { id: globalId },
        data: { points: customer.points } // Restore original points
      });
      await prisma.pointTransaction.delete({
        where: { id: transaction.id }
      });
      return data({ error: "Failed to create discount code: " + userErrors[0].message }, { 
        status: 400,
        headers: { "Access-Control-Allow-Origin": "*" }
      });
    }

    return data({ success: true, transaction, discountCode }, {
      headers: { "Access-Control-Allow-Origin": "*" }
    });
  } catch (error: any) {
    console.error("Error redeeming points:", error);
    return data({ error: "Internal server error: " + (error?.message || String(error)) }, { 
      status: 500,
      headers: { "Access-Control-Allow-Origin": "*" }
    });
  }
};
