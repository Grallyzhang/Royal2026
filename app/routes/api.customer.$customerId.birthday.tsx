import prisma from "../db.server";
import { data } from "react-router";
import jwt from "jsonwebtoken";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export const loader = async ({ request }: { request: Request }) => {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders,
    });
  }
  return new Response("Method not allowed", { status: 405 });
};

export const action = async ({ request, params }: { request: Request, params: any }) => {
  if (request.method !== "POST") {
    return data({ error: "Method not allowed" }, { status: 405, headers: corsHeaders });
  }

  const authHeader = request.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return data({ error: "Unauthorized: Missing session token" }, { status: 401, headers: corsHeaders });
  }

  const token = authHeader.replace(/^Bearer\s+/i, "");
  
  try {
    const SHOPIFY_API_SECRET = process.env.SHOPIFY_API_SECRET;
    const SHOPIFY_CLIENT_ID = process.env.SHOPIFY_API_KEY; 
    
    if (SHOPIFY_API_SECRET && SHOPIFY_CLIENT_ID) {
      const payload = jwt.verify(token, SHOPIFY_API_SECRET, { clockTolerance: 15 }) as any;
      
      if (payload.aud !== SHOPIFY_CLIENT_ID) {
        return data({ error: "Invalid audience" }, { status: 401, headers: corsHeaders });
      }
      
      const customerGid = payload.sub;
      if (!customerGid) {
        return data({ error: "No customer in session" }, { status: 403, headers: corsHeaders });
      }
    }
  } catch (err: any) {
    if (err.name === "TokenExpiredError") {
      // Intentionally swallow the log for TokenExpiredError to avoid terminal clutter
      // as frontend extensions routinely fetch new tokens and retry.
    } else {
      console.error("Session token verify failed", err);
    }
    return data({ error: "Invalid or expired session token" }, { status: 401, headers: corsHeaders });
  }
  
  const customerId = params.customerId;
  if (!customerId) {
    return data({ error: "Customer ID is required" }, { status: 400, headers: corsHeaders });
  }

  const numericId = customerId.replace("gid://shopify/Customer/", "");
  const globalId = `gid://shopify/Customer/${numericId}`;

  try {
    const body = await request.json();
    const birthday = body.birthday;

    if (!birthday) {
      return data({ error: "Birthday is required" }, { status: 400, headers: corsHeaders });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(birthday)) {
      return data({ error: "Invalid birthday format, expected YYYY-MM-DD" }, { status: 400, headers: corsHeaders });
    }

    const updatedCustomer = await prisma.customer.update({
      where: { id: globalId },
      data: { birthday: birthday }
    });

    // Attempt to sync the birthday back to the customer's app metafield
    try {
      const { authenticate } = require("../shopify.server");
      // This is a naive attempt, as we might need offline session to make admin API calls
      // If this fails, the sync will happen during next admin import/save
    } catch (e) {
      console.error("Could not sync birthday to Shopify automatically", e);
    }

    return data({ success: true, birthday: updatedCustomer.birthday }, { headers: corsHeaders });
  } catch (error) {
    console.error("Error updating customer birthday:", error);
    return data({ error: "Failed to update customer birthday" }, { status: 500, headers: corsHeaders });
  }
};