import { data } from "react-router";
import type { ActionFunctionArgs } from "react-router";
import prisma from "../db.server";

export const action = async ({ request }: ActionFunctionArgs) => {
  // Handle CORS preflight
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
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

    if (customer) {
      await prisma.customer.update({
        where: { id: globalId },
        data: { 
          points: customer.points + parseInt(points, 10),
          lifetimePoints: customer.lifetimePoints + parseInt(points, 10)
        }
      });
    } else {
      // Create customer if doesn't exist
      await prisma.customer.create({
        data: {
          id: globalId,
          shop,
          points: parseInt(points, 10),
          lifetimePoints: parseInt(points, 10),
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
