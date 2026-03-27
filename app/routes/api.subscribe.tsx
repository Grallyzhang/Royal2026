import { data } from "react-router";
import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import { unauthenticated } from "../shopify.server";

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
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders,
    });
  }

  if (request.method !== "POST") {
    return data({ error: "Method not allowed" }, { 
      status: 405,
      headers: corsHeaders 
    });
  }

  try {
    const body = await request.json();
    const { email, shop, customerId } = body;

    if (!email || !shop) {
      return data({ error: "Email and shop are required" }, { 
        status: 400,
        headers: corsHeaders 
      });
    }

    const { admin } = await unauthenticated.admin(shop);

    // 1. Search for existing customer by email
    const searchResponse = await admin.graphql(`
      query customerSearch($query: String!) {
        customers(first: 1, query: $query) {
          edges {
            node {
              id
              email
              emailMarketingConsent {
                marketingState
              }
            }
          }
        }
      }
    `, {
      variables: { query: `email:${email}` }
    });

    const searchData = await searchResponse.json();
    const existingCustomer = searchData.data?.customers?.edges?.[0]?.node;

    if (existingCustomer) {
      // Customer exists, update their marketing consent
      if (existingCustomer.emailMarketingConsent?.marketingState !== "SUBSCRIBED") {
        const updateResponse = await admin.graphql(`
          mutation customerEmailMarketingConsentUpdate($input: CustomerEmailMarketingConsentUpdateInput!) {
            customerEmailMarketingConsentUpdate(input: $input) {
              customer {
                id
              }
              userErrors {
                field
                message
              }
            }
          }
        `, {
          variables: {
            input: {
              customerId: existingCustomer.id,
              emailMarketingConsent: {
                marketingState: "SUBSCRIBED",
                marketingOptInLevel: "SINGLE_OPT_IN",
                consentUpdatedAt: new Date().toISOString()
              }
            }
          }
        });

        const updateData = await updateResponse.json();
        const errors = updateData.data?.customerEmailMarketingConsentUpdate?.userErrors;
        
        if (errors && errors.length > 0) {
          return data({ error: errors[0].message }, { status: 400, headers: corsHeaders });
        }
      }
    } else {
      // Create new customer with subscription
      const createResponse = await admin.graphql(`
        mutation customerCreate($input: CustomerInput!) {
          customerCreate(input: $input) {
            customer {
              id
            }
            userErrors {
              field
              message
            }
          }
        }
      `, {
        variables: {
          input: {
            email: email,
            emailMarketingConsent: {
              marketingState: "SUBSCRIBED",
              marketingOptInLevel: "SINGLE_OPT_IN",
              consentUpdatedAt: new Date().toISOString()
            }
          }
        }
      });

      const createData = await createResponse.json();
      const errors = createData.data?.customerCreate?.userErrors;

      if (errors && errors.length > 0) {
        return data({ error: errors[0].message }, { status: 400, headers: corsHeaders });
      }
    }

    return data({ success: true, message: "Successfully subscribed" }, { headers: corsHeaders });

  } catch (error: any) {
    console.error("Newsletter subscription error:", error);
    return data({ error: "Internal server error: " + (error?.message || String(error)) }, { 
      status: 500,
      headers: corsHeaders 
    });
  }
};
