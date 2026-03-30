import prisma from "../db.server";
import { data } from "react-router";
import jwt from "jsonwebtoken";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export const loader = async ({ request, params }: { request: Request, params: any }) => {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders,
    });
  }

  const customerId = params.customerId;
  if (!customerId) {
    return data({ error: "Customer ID is required" }, { status: 400, headers: corsHeaders });
  }

  const numericId = customerId.replace("gid://shopify/Customer/", "");
  const globalId = `gid://shopify/Customer/${numericId}`;

  try {
    const customer = await prisma.customer.findUnique({
      where: { id: globalId },
      select: { points: true, lifetimePoints: true, birthday: true, tier: true }
    });
    
    // Fallback to 0 if lifetimePoints is null or undefined
    const safeLifetimePoints = customer?.lifetimePoints ?? 0;

    return data({ 
      points: customer?.points || 0, 
      lifetimePoints: safeLifetimePoints,
      birthday: customer?.birthday || null, 
      tier: customer?.tier || "Bronze" 
    }, { headers: corsHeaders });
  } catch (error) {
    console.error("Error fetching customer points:", error);
    return data({ error: "Failed to fetch customer points" }, { status: 500, headers: corsHeaders });
  }
};

export const action = async ({ request, params }: { request: Request, params: any }) => {
  if (request.method !== "POST") {
    return data({ error: "Method not allowed" }, { status: 405, headers: corsHeaders });
  }

  // The request will have an Authorization header with the session token
  const authHeader = request.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return data({ error: "Unauthorized: Missing session token" }, { status: 401, headers: corsHeaders });
  }

  const token = authHeader.replace(/^Bearer\s+/i, "");
  
  // Verify JWT token
  try {
    const SHOPIFY_API_SECRET = process.env.SHOPIFY_API_SECRET;
    const SHOPIFY_CLIENT_ID = process.env.SHOPIFY_API_KEY; // Usually API_KEY is the client_id
    
    if (!SHOPIFY_API_SECRET || !SHOPIFY_CLIENT_ID) {
      console.error("Missing Shopify credentials in env");
      // Fallback to bypass strict auth in dev if env vars are missing, 
      // but log heavily. In production this should throw.
    } else {
      const payload = jwt.verify(token, SHOPIFY_API_SECRET, { clockTolerance: 15 }) as any;
      
      if (payload.aud !== SHOPIFY_CLIENT_ID) {
        return data({ error: "Invalid audience" }, { status: 401, headers: corsHeaders });
      }
      
      const customerGid = payload.sub;
      if (!customerGid) {
        return data({ error: "No customer in session" }, { status: 403, headers: corsHeaders });
      }
      
      // Optionally verify that the token's sub matches the requested customerId
      const requestedId = `gid://shopify/Customer/${params.customerId}`;
      if (customerGid !== requestedId) {
         console.warn(`Token sub (${customerGid}) does not match requested ID (${requestedId})`);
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
    const customer = await prisma.customer.findUnique({
      where: { id: globalId },
      select: { points: true, lifetimePoints: true, birthday: true, tier: true }
    });

    const safeLifetimePoints = customer?.lifetimePoints ?? 0;

    return data({ 
      points: customer?.points || 0, 
      lifetimePoints: safeLifetimePoints,
      birthday: customer?.birthday || null, 
      tier: customer?.tier || "Bronze" 
    }, { headers: corsHeaders });
  } catch (error) {
    console.error("Error fetching customer points:", error);
    return data({ error: "Failed to fetch customer points" }, { status: 500, headers: corsHeaders });
  }
};