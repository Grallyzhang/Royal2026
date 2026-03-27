import prisma from "../db.server";
import { data } from "react-router";
import type { Route } from "./+types/api.activity.$customerId";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export const loader = async ({ request, params }: Route.LoaderArgs) => {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders,
    });
  }

  const customerId = params.customerId;
  
  if (!customerId) {
    throw data({ error: "Customer ID is required" }, {
      status: 400,
      headers: corsHeaders
    });
  }

  // Handle both global ID and numeric ID
  const numericId = customerId.replace("gid://shopify/Customer/", "");
  const globalId = `gid://shopify/Customer/${numericId}`;

  try {
    const transactions = await prisma.pointTransaction.findMany({
      where: {
        customerId: globalId
      },
      orderBy: {
        createdAt: "desc"
      },
      take: 100
    });

    return data({ transactions }, {
      headers: corsHeaders
    });
  } catch (error) {
    console.error("Error fetching transactions:", error);
    throw data({ error: "Failed to fetch transactions" }, {
      status: 500,
      headers: corsHeaders
    });
  }
};
