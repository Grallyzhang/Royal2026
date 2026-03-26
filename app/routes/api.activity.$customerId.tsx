import prisma from "../db.server";
import { data } from "react-router";
import type { Route } from "./+types/api.activity.$customerId";

export const loader = async ({ params }: Route.LoaderArgs) => {
  const customerId = params.customerId;
  
  if (!customerId) {
    throw data({ error: "Customer ID is required" }, {
      status: 400,
      headers: {
        "Access-Control-Allow-Origin": "*",
      }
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
      take: 10
    });

    return data({ transactions }, {
      headers: {
        "Access-Control-Allow-Origin": "*",
      }
    });
  } catch (error) {
    console.error("Error fetching transactions:", error);
    throw data({ error: "Failed to fetch transactions" }, {
      status: 500,
      headers: {
        "Access-Control-Allow-Origin": "*",
      }
    });
  }
};
