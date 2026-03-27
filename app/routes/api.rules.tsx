import { data } from "react-router";
import type { LoaderFunctionArgs } from "react-router";
import prisma from "../db.server";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders,
    });
  }

  try {
    const url = new URL(request.url);
    const shop = url.searchParams.get("shop");

    if (!shop) {
      return data({ error: "Missing shop parameter" }, { 
        status: 400,
        headers: corsHeaders
      });
    }

    const programSetting = await prisma.programSetting.findUnique({
      where: { shop }
    });

    if (!programSetting) {
      return data({ error: "Program settings not found for this shop" }, { 
        status: 404,
        headers: corsHeaders
      });
    }

    // Also check the VipTier table directly
    let tiersData: string | null | undefined = null;
    
    if (!tiersData || tiersData === "[]" || tiersData === "null") {
      try {
        const directTiers = await prisma.vipTier.findMany({
          where: { shop },
          orderBy: { entryPoints: 'asc' }
        });
        
        if (directTiers && directTiers.length > 0) {
          // Map entryPoints to threshold for backward compatibility with frontend
          const mappedTiers = directTiers.map((tier: any) => ({
            ...tier,
            threshold: tier.entryPoints
          }));
          tiersData = JSON.stringify(mappedTiers);
          console.log("[api.rules] Fetched tiers from VipTier table instead of ProgramSetting:", directTiers.length);
        }
      } catch (tierErr) {
        console.error("Error fetching from VipTier table:", tierErr);
      }
    }

    // Return the global rules needed by the UI extension
    return data({
      tiers: tiersData || "[]",
      pointsName: programSetting.pointsName || "Points"
    }, {
      headers: corsHeaders
    });

  } catch (error: any) {
    console.error("Error fetching rules:", error);
    return data({ error: "Internal server error" }, { 
      status: 500,
      headers: corsHeaders
    });
  }
};
