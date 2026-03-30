import { data } from "react-router";
import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import prisma from "../db.server";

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
    const { customerId, shop, type, points, description } = body;

    if (!customerId || !shop || !type || points === undefined) {
      return data({ error: "Missing required fields" }, { 
        status: 400,
        headers: { "Access-Control-Allow-Origin": "*" }
      });
    }

    const numericId = customerId.replace("gid://shopify/Customer/", "");
    const globalId = `gid://shopify/Customer/${numericId}`;

    // Check if it's a one-time task (everything except PLACE_ORDER)
    if (type !== "PLACE_ORDER") {
      const existing = await prisma.pointTransaction.findFirst({
        where: {
          customerId: globalId,
          type: "EARN",
          description: type // we store the ruleType in description
        }
      });

      if (existing) {
        return data({ error: "Task already completed" }, { 
          status: 400,
          headers: { "Access-Control-Allow-Origin": "*" }
        });
      }
    }

    // Add points transaction
    const transaction = await prisma.pointTransaction.create({
      data: {
        customerId: globalId,
        shop,
        amount: parseInt(points, 10),
        type: "EARN",
        description: type,
      }
    });

    // Update customer total points
    const customer = await prisma.customer.findUnique({
      where: { id: globalId }
    });

    const newPoints = (customer?.points || 0) + parseInt(points, 10);
    const newLifetimePoints = (customer?.lifetimePoints || 0) + parseInt(points, 10);

    // Auto-calculate tier
    const tiers = await prisma.vipTier.findMany({
      where: { shop },
      orderBy: { entryPoints: "desc" }, // Highest first
    });
    
    let calculatedTier = "Bronze";
    for (const t of tiers) {
      if (newLifetimePoints >= t.entryPoints) {
        calculatedTier = t.name;
        break;
      }
    }

    // Only upgrade, don't downgrade (in case of manual admin override)
    let newTier = customer?.tier || "Bronze";
    const currentTierIndex = tiers.findIndex((t: any) => t.name === newTier);
    const calculatedTierIndex = tiers.findIndex((t: any) => t.name === calculatedTier);
    
    // Lower index in the descending array means higher tier
    if (calculatedTierIndex !== -1 && (currentTierIndex === -1 || calculatedTierIndex < currentTierIndex)) {
      newTier = calculatedTier;
    }

    if (customer) {
      await prisma.customer.update({
        where: { id: globalId },
        data: { 
          points: newPoints,
          lifetimePoints: newLifetimePoints,
          tier: newTier
        }
      });
    } else {
      // Create customer if doesn't exist
      await prisma.customer.create({
        data: {
          id: globalId,
          shop,
          points: newPoints,
          lifetimePoints: newLifetimePoints,
          tier: newTier
        }
      });
    }

    return data({ success: true, transaction }, {
      headers: { "Access-Control-Allow-Origin": "*" }
    });
  } catch (error) {
    console.error("Error earning points:", error);
    return data({ error: "Internal server error" }, { 
      status: 500,
      headers: { "Access-Control-Allow-Origin": "*" }
    });
  }
};
