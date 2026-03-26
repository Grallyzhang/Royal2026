var _a;
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { PassThrough } from "stream";
import { renderToPipeableStream } from "react-dom/server";
import { ServerRouter, UNSAFE_withComponentProps, Meta, Links, Outlet, ScrollRestoration, Scripts, data, useLoaderData, useActionData, Form, redirect, Link, UNSAFE_withErrorBoundaryProps, useRouteError, useNavigate, useSubmit, useNavigation } from "react-router";
import { createReadableStreamFromReadable } from "@react-router/node";
import { isbot } from "isbot";
import "@shopify/shopify-app-react-router/adapters/node";
import { shopifyApp, AppDistribution, ApiVersion, LoginErrorType, boundary } from "@shopify/shopify-app-react-router/server";
import { PrismaSessionStorage } from "@shopify/shopify-app-session-storage-prisma";
import { createRequire } from "module";
import jwt from "jsonwebtoken";
import { AppProvider } from "@shopify/shopify-app-react-router/react";
import { useState, useEffect, useCallback } from "react";
import { NavMenu } from "@shopify/app-bridge-react";
import { AppProvider as AppProvider$1, Page, BlockStack, InlineStack, Button, Box, Badge, Modal, Text, Banner, Grid, Card, Layout, Checkbox, TextField, ProgressBar, Divider, Select, RadioButton, Icon, rgbToHsb, hexToRgb, rgbToHex, hsbToRgb, Popover, ColorPicker, Thumbnail, DropZone, ActionList, FormLayout, ChoiceList, Tag, LegacyStack, useIndexResourceState, IndexTable } from "@shopify/polaris";
import { InfoIcon, XIcon, GiftCardIcon, StarIcon, PlusIcon, DeleteIcon, SearchIcon, EditIcon } from "@shopify/polaris-icons";
const require$1 = createRequire(import.meta.url);
let PrismaClient;
try {
  PrismaClient = require$1("./prisma-client2").PrismaClient;
} catch (e) {
  PrismaClient = require$1("../../app/prisma-client2").PrismaClient;
}
if (process.env.NODE_ENV !== "production") {
  if (!global.prismaGlobal_v2) {
    global.prismaGlobal_v2 = new PrismaClient();
  }
}
const prisma = global.prismaGlobal_v2 ?? new PrismaClient();
const scopes = ((_a = process.env.SCOPES) == null ? void 0 : _a.split(",")) || [];
if (!scopes.includes("read_customers")) scopes.push("read_customers");
if (!scopes.includes("read_orders")) scopes.push("read_orders");
if (!scopes.includes("read_locales")) scopes.push("read_locales");
const shopify = shopifyApp({
  apiKey: process.env.SHOPIFY_API_KEY,
  apiSecretKey: process.env.SHOPIFY_API_SECRET || "",
  apiVersion: ApiVersion.October25,
  scopes,
  appUrl: process.env.SHOPIFY_APP_URL || "",
  authPathPrefix: "/auth",
  sessionStorage: new PrismaSessionStorage(prisma),
  distribution: AppDistribution.AppStore,
  future: {
    expiringOfflineAccessTokens: true
  },
  ...process.env.SHOP_CUSTOM_DOMAIN ? { customShopDomains: [process.env.SHOP_CUSTOM_DOMAIN] } : {}
});
ApiVersion.October25;
const addDocumentResponseHeaders = shopify.addDocumentResponseHeaders;
const authenticate = shopify.authenticate;
shopify.unauthenticated;
const login = shopify.login;
shopify.registerWebhooks;
shopify.sessionStorage;
const streamTimeout = 5e3;
async function handleRequest(request, responseStatusCode, responseHeaders, reactRouterContext) {
  addDocumentResponseHeaders(request, responseHeaders);
  const userAgent = request.headers.get("user-agent");
  const callbackName = isbot(userAgent ?? "") ? "onAllReady" : "onShellReady";
  return new Promise((resolve, reject) => {
    const { pipe, abort } = renderToPipeableStream(
      /* @__PURE__ */ jsx(
        ServerRouter,
        {
          context: reactRouterContext,
          url: request.url
        }
      ),
      {
        [callbackName]: () => {
          const body = new PassThrough();
          const stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html");
          resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode
            })
          );
          pipe(body);
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500;
          console.error(error);
        }
      }
    );
    setTimeout(abort, streamTimeout + 1e3);
  });
}
const entryServer = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: handleRequest,
  streamTimeout
}, Symbol.toStringTag, { value: "Module" }));
const root = UNSAFE_withComponentProps(function App() {
  return /* @__PURE__ */ jsxs("html", {
    lang: "en",
    children: [/* @__PURE__ */ jsxs("head", {
      children: [/* @__PURE__ */ jsx("meta", {
        charSet: "utf-8"
      }), /* @__PURE__ */ jsx("meta", {
        name: "viewport",
        content: "width=device-width,initial-scale=1"
      }), /* @__PURE__ */ jsx("link", {
        rel: "preconnect",
        href: "https://cdn.shopify.com/"
      }), /* @__PURE__ */ jsx("link", {
        rel: "stylesheet",
        href: "https://cdn.shopify.com/static/fonts/inter/v4/styles.css"
      }), /* @__PURE__ */ jsx(Meta, {}), /* @__PURE__ */ jsx(Links, {})]
    }), /* @__PURE__ */ jsxs("body", {
      children: [/* @__PURE__ */ jsx(Outlet, {}), /* @__PURE__ */ jsx(ScrollRestoration, {}), /* @__PURE__ */ jsx(Scripts, {})]
    })]
  });
});
const route0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: root
}, Symbol.toStringTag, { value: "Module" }));
const corsHeaders$2 = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization"
};
const options$2 = () => {
  return new Response(null, {
    status: 204,
    headers: corsHeaders$2
  });
};
const action$g = async ({
  request,
  params
}) => {
  if (request.method !== "POST") {
    return data({
      error: "Method not allowed"
    }, {
      status: 405,
      headers: corsHeaders$2
    });
  }
  const authHeader = request.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return data({
      error: "Unauthorized: Missing session token"
    }, {
      status: 401,
      headers: corsHeaders$2
    });
  }
  const token = authHeader.replace(/^Bearer\s+/i, "");
  try {
    const SHOPIFY_API_SECRET = process.env.SHOPIFY_API_SECRET;
    const SHOPIFY_CLIENT_ID = process.env.SHOPIFY_API_KEY;
    if (SHOPIFY_API_SECRET && SHOPIFY_CLIENT_ID) {
      const payload = jwt.verify(token, SHOPIFY_API_SECRET);
      if (payload.aud !== SHOPIFY_CLIENT_ID) {
        return data({
          error: "Invalid audience"
        }, {
          status: 401,
          headers: corsHeaders$2
        });
      }
      const customerGid = payload.sub;
      if (!customerGid) {
        return data({
          error: "No customer in session"
        }, {
          status: 403,
          headers: corsHeaders$2
        });
      }
    }
  } catch (err) {
    return data({
      error: "Invalid or expired session token"
    }, {
      status: 401,
      headers: corsHeaders$2
    });
  }
  const customerId = params.customerId;
  if (!customerId) {
    return data({
      error: "Customer ID is required"
    }, {
      status: 400,
      headers: corsHeaders$2
    });
  }
  const numericId = customerId.replace("gid://shopify/Customer/", "");
  const globalId = `gid://shopify/Customer/${numericId}`;
  try {
    const body = await request.json();
    const birthday = body.birthday;
    if (!birthday) {
      return data({
        error: "Birthday is required"
      }, {
        status: 400,
        headers: corsHeaders$2
      });
    }
    const updatedCustomer = await prisma.customer.update({
      where: {
        id: globalId
      },
      data: {
        birthday
      }
    });
    try {
      const {
        authenticate: authenticate2
      } = require("../shopify.server");
    } catch (e) {
      console.error("Could not sync birthday to Shopify automatically", e);
    }
    return data({
      success: true,
      birthday: updatedCustomer.birthday
    }, {
      headers: corsHeaders$2
    });
  } catch (error) {
    console.error("Error updating customer birthday:", error);
    return data({
      error: "Failed to update customer birthday"
    }, {
      status: 500,
      headers: corsHeaders$2
    });
  }
};
const route1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$g,
  options: options$2
}, Symbol.toStringTag, { value: "Module" }));
const corsHeaders$1 = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization"
};
const options$1 = () => {
  return new Response(null, {
    status: 204,
    headers: corsHeaders$1
  });
};
const action$f = async ({
  request,
  params
}) => {
  if (request.method !== "POST") {
    return data({
      error: "Method not allowed"
    }, {
      status: 405,
      headers: corsHeaders$1
    });
  }
  const authHeader = request.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return data({
      error: "Unauthorized: Missing session token"
    }, {
      status: 401,
      headers: corsHeaders$1
    });
  }
  const token = authHeader.replace(/^Bearer\s+/i, "");
  try {
    const SHOPIFY_API_SECRET = process.env.SHOPIFY_API_SECRET;
    const SHOPIFY_CLIENT_ID = process.env.SHOPIFY_API_KEY;
    if (!SHOPIFY_API_SECRET || !SHOPIFY_CLIENT_ID) {
      console.error("Missing Shopify credentials in env");
    } else {
      const payload = jwt.verify(token, SHOPIFY_API_SECRET);
      if (payload.aud !== SHOPIFY_CLIENT_ID) {
        return data({
          error: "Invalid audience"
        }, {
          status: 401,
          headers: corsHeaders$1
        });
      }
      const customerGid = payload.sub;
      if (!customerGid) {
        return data({
          error: "No customer in session"
        }, {
          status: 403,
          headers: corsHeaders$1
        });
      }
      const requestedId = `gid://shopify/Customer/${params.customerId}`;
      if (customerGid !== requestedId) {
        console.warn(`Token sub (${customerGid}) does not match requested ID (${requestedId})`);
      }
    }
  } catch (err) {
    console.error("Session token verify failed", err);
    return data({
      error: "Invalid or expired session token"
    }, {
      status: 401,
      headers: corsHeaders$1
    });
  }
  const customerId = params.customerId;
  if (!customerId) {
    return data({
      error: "Customer ID is required"
    }, {
      status: 400,
      headers: corsHeaders$1
    });
  }
  const numericId = customerId.replace("gid://shopify/Customer/", "");
  const globalId = `gid://shopify/Customer/${numericId}`;
  try {
    const customer = await prisma.customer.findUnique({
      where: {
        id: globalId
      },
      select: {
        points: true,
        birthday: true
      }
    });
    return data({
      points: (customer == null ? void 0 : customer.points) || 0,
      birthday: (customer == null ? void 0 : customer.birthday) || null
    }, {
      headers: corsHeaders$1
    });
  } catch (error) {
    console.error("Error fetching customer points:", error);
    return data({
      error: "Failed to fetch customer points"
    }, {
      status: 500,
      headers: corsHeaders$1
    });
  }
};
const route2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$f,
  options: options$1
}, Symbol.toStringTag, { value: "Module" }));
const action$e = async ({
  request
}) => {
  const {
    payload,
    session,
    topic,
    shop
  } = await authenticate.webhook(request);
  console.log(`Received ${topic} webhook for ${shop}`);
  const current = payload.current;
  if (session) {
    await prisma.session.update({
      where: {
        id: session.id
      },
      data: {
        scope: current.toString()
      }
    });
  }
  return new Response();
};
const route3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$e
}, Symbol.toStringTag, { value: "Module" }));
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};
const options = () => {
  return new Response(null, {
    status: 204,
    headers: corsHeaders
  });
};
const loader$g = async ({
  params
}) => {
  const customerId = params.customerId;
  if (!customerId) {
    throw data({
      error: "Customer ID is required"
    }, {
      status: 400,
      headers: corsHeaders
    });
  }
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
    return data({
      transactions
    }, {
      headers: corsHeaders
    });
  } catch (error) {
    console.error("Error fetching transactions:", error);
    throw data({
      error: "Failed to fetch transactions"
    }, {
      status: 500,
      headers: corsHeaders
    });
  }
};
const route4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  loader: loader$g,
  options
}, Symbol.toStringTag, { value: "Module" }));
const action$d = async ({
  request
}) => {
  const {
    shop,
    session,
    topic
  } = await authenticate.webhook(request);
  console.log(`Received ${topic} webhook for ${shop}`);
  if (session) {
    await prisma.session.deleteMany({
      where: {
        shop
      }
    });
  }
  return new Response();
};
const route5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$d
}, Symbol.toStringTag, { value: "Module" }));
const action$c = async ({
  request
}) => {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
      }
    });
  }
  if (request.method !== "POST") {
    return data({
      error: "Method not allowed"
    }, {
      status: 405,
      headers: {
        "Access-Control-Allow-Origin": "*"
      }
    });
  }
  try {
    const body = await request.json();
    const {
      customerId,
      shop,
      ruleId,
      pointsCost,
      discountCode
    } = body;
    if (!customerId || !shop || !pointsCost || !discountCode) {
      return data({
        error: "Missing required fields"
      }, {
        status: 400,
        headers: {
          "Access-Control-Allow-Origin": "*"
        }
      });
    }
    const numericId = customerId.replace("gid://shopify/Customer/", "");
    const globalId = `gid://shopify/Customer/${numericId}`;
    const customer = await prisma.customer.findUnique({
      where: {
        id: globalId
      }
    });
    if (!customer || customer.points < parseInt(pointsCost, 10)) {
      return data({
        error: "Not enough points"
      }, {
        status: 400,
        headers: {
          "Access-Control-Allow-Origin": "*"
        }
      });
    }
    await prisma.customer.update({
      where: {
        id: globalId
      },
      data: {
        points: customer.points - parseInt(pointsCost, 10)
      }
    });
    const transaction = await prisma.pointTransaction.create({
      data: {
        customerId: globalId,
        shop,
        amount: -parseInt(pointsCost, 10),
        type: "REDEEM",
        description: discountCode
      }
    });
    const {
      admin
    } = await unauthenticated.admin(shop);
    let discountAmount = 10;
    let discountType = "FIXED_AMOUNT";
    const programSetting = await prisma.programSetting.findUnique({
      where: {
        shop
      }
    });
    if (programSetting && programSetting.waysToRedeem) {
      try {
        const rules = JSON.parse(programSetting.waysToRedeem);
        const rule = rules.find((r) => r.id === ruleId);
        if (rule && rule.settings) {
          if (rule.type === "AMOUNT_DISCOUNT" && rule.settings.discountAmount) {
            discountAmount = rule.settings.discountAmount;
            discountType = "FIXED_AMOUNT";
          } else if (rule.type === "PERCENTAGE_OFF" && rule.settings.discountAmount) {
            discountAmount = rule.settings.discountAmount / 100;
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
      startsAt: (/* @__PURE__ */ new Date()).toISOString(),
      customerSelection: {
        customers: {
          add: [globalId]
        }
      },
      customerGets: {
        value: discountType === "PERCENTAGE" ? {
          percentage: discountAmount
        } : {
          discountAmount: {
            amount: discountAmount,
            appliesOnEachItem: false
          }
        },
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
      variables: {
        basicCodeDiscount
      }
    });
    const responseJson = await response.json();
    console.log("Discount creation response:", JSON.stringify(responseJson));
    return data({
      success: true,
      transaction,
      discountCode
    }, {
      headers: {
        "Access-Control-Allow-Origin": "*"
      }
    });
  } catch (error) {
    console.error("Error redeeming points:", error);
    return data({
      error: "Internal server error"
    }, {
      status: 500,
      headers: {
        "Access-Control-Allow-Origin": "*"
      }
    });
  }
};
const route6 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$c
}, Symbol.toStringTag, { value: "Module" }));
function loginErrorMessage(loginErrors) {
  if ((loginErrors == null ? void 0 : loginErrors.shop) === LoginErrorType.MissingShop) {
    return { shop: "Please enter your shop domain to log in" };
  } else if ((loginErrors == null ? void 0 : loginErrors.shop) === LoginErrorType.InvalidShop) {
    return { shop: "Please enter a valid shop domain to log in" };
  }
  return {};
}
const loader$f = async ({
  request
}) => {
  const errors = loginErrorMessage(await login(request));
  return {
    errors
  };
};
const action$b = async ({
  request
}) => {
  const errors = loginErrorMessage(await login(request));
  return {
    errors
  };
};
const route$1 = UNSAFE_withComponentProps(function Auth() {
  const loaderData = useLoaderData();
  const actionData = useActionData();
  const [shop, setShop] = useState("");
  const {
    errors
  } = actionData || loaderData;
  return /* @__PURE__ */ jsx(AppProvider, {
    embedded: false,
    children: /* @__PURE__ */ jsx("s-page", {
      children: /* @__PURE__ */ jsx(Form, {
        method: "post",
        children: /* @__PURE__ */ jsxs("s-section", {
          heading: "Log in",
          children: [/* @__PURE__ */ jsx("s-text-field", {
            name: "shop",
            label: "Shop domain",
            details: "example.myshopify.com",
            value: shop,
            onChange: (e) => setShop(e.currentTarget.value || ""),
            autocomplete: "on",
            error: errors.shop
          }), /* @__PURE__ */ jsx("s-button", {
            type: "submit",
            children: "Log in"
          })]
        })
      })
    })
  });
});
const route7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$b,
  default: route$1,
  loader: loader$f
}, Symbol.toStringTag, { value: "Module" }));
const action$a = async ({
  request
}) => {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
      }
    });
  }
  if (request.method !== "POST") {
    return data({
      error: "Method not allowed"
    }, {
      status: 405,
      headers: {
        "Access-Control-Allow-Origin": "*"
      }
    });
  }
  try {
    const body = await request.json();
    const {
      customerId,
      shop,
      type,
      points,
      description
    } = body;
    if (!customerId || !shop || !type || points === void 0) {
      return data({
        error: "Missing required fields"
      }, {
        status: 400,
        headers: {
          "Access-Control-Allow-Origin": "*"
        }
      });
    }
    const numericId = customerId.replace("gid://shopify/Customer/", "");
    const globalId = `gid://shopify/Customer/${numericId}`;
    if (type !== "PLACE_ORDER") {
      const existing = await prisma.pointTransaction.findFirst({
        where: {
          customerId: globalId,
          type: "EARN",
          description: type
          // we store the ruleType in description
        }
      });
      if (existing) {
        return data({
          error: "Task already completed"
        }, {
          status: 400,
          headers: {
            "Access-Control-Allow-Origin": "*"
          }
        });
      }
    }
    const transaction = await prisma.pointTransaction.create({
      data: {
        customerId: globalId,
        shop,
        amount: parseInt(points, 10),
        type: "EARN",
        description: type
      }
    });
    const customer = await prisma.customer.findUnique({
      where: {
        id: globalId
      }
    });
    if (customer) {
      await prisma.customer.update({
        where: {
          id: globalId
        },
        data: {
          points: customer.points + parseInt(points, 10),
          lifetimePoints: customer.lifetimePoints + parseInt(points, 10)
        }
      });
    } else {
      await prisma.customer.create({
        data: {
          id: globalId,
          shop,
          points: parseInt(points, 10),
          lifetimePoints: parseInt(points, 10)
        }
      });
    }
    return data({
      success: true,
      transaction
    }, {
      headers: {
        "Access-Control-Allow-Origin": "*"
      }
    });
  } catch (error) {
    console.error("Error earning points:", error);
    return data({
      error: "Internal server error"
    }, {
      status: 500,
      headers: {
        "Access-Control-Allow-Origin": "*"
      }
    });
  }
};
const route8 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$a
}, Symbol.toStringTag, { value: "Module" }));
const loader$e = async ({
  request
}) => {
  await authenticate.admin(request);
  return null;
};
const headers$1 = (headersArgs) => {
  return boundary.headers(headersArgs);
};
const route9 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  headers: headers$1,
  loader: loader$e
}, Symbol.toStringTag, { value: "Module" }));
const index = "_index_1hqgz_1";
const heading = "_heading_1hqgz_21";
const text = "_text_1hqgz_23";
const content = "_content_1hqgz_43";
const form = "_form_1hqgz_53";
const label = "_label_1hqgz_69";
const input = "_input_1hqgz_85";
const button = "_button_1hqgz_93";
const list = "_list_1hqgz_101";
const styles = {
  index,
  heading,
  text,
  content,
  form,
  label,
  input,
  button,
  list
};
const loader$d = async ({
  request
}) => {
  const url = new URL(request.url);
  if (url.searchParams.get("shop")) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }
  return {
    showForm: Boolean(login)
  };
};
const route = UNSAFE_withComponentProps(function App2() {
  const {
    showForm
  } = useLoaderData();
  return /* @__PURE__ */ jsx("div", {
    className: styles.index,
    children: /* @__PURE__ */ jsxs("div", {
      className: styles.content,
      children: [/* @__PURE__ */ jsx("h1", {
        className: styles.heading,
        children: "A short heading about [your app]"
      }), /* @__PURE__ */ jsx("p", {
        className: styles.text,
        children: "A tagline about [your app] that describes your value proposition."
      }), showForm && /* @__PURE__ */ jsxs(Form, {
        className: styles.form,
        method: "post",
        action: "/auth/login",
        children: [/* @__PURE__ */ jsxs("label", {
          className: styles.label,
          children: [/* @__PURE__ */ jsx("span", {
            children: "Shop domain"
          }), /* @__PURE__ */ jsx("input", {
            className: styles.input,
            type: "text",
            name: "shop"
          }), /* @__PURE__ */ jsx("span", {
            children: "e.g: my-shop-domain.myshopify.com"
          })]
        }), /* @__PURE__ */ jsx("button", {
          className: styles.button,
          type: "submit",
          children: "Log in"
        })]
      }), /* @__PURE__ */ jsxs("ul", {
        className: styles.list,
        children: [/* @__PURE__ */ jsxs("li", {
          children: [/* @__PURE__ */ jsx("strong", {
            children: "Product feature"
          }), ". Some detail about your feature and its benefit to your customer."]
        }), /* @__PURE__ */ jsxs("li", {
          children: [/* @__PURE__ */ jsx("strong", {
            children: "Product feature"
          }), ". Some detail about your feature and its benefit to your customer."]
        }), /* @__PURE__ */ jsxs("li", {
          children: [/* @__PURE__ */ jsx("strong", {
            children: "Product feature"
          }), ". Some detail about your feature and its benefit to your customer."]
        })]
      })]
    })
  });
});
const route10 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: route,
  loader: loader$d
}, Symbol.toStringTag, { value: "Module" }));
const polarisStyles = "/assets/styles-x1cbIzLV.css";
const Polaris = /* @__PURE__ */ JSON.parse('{"ActionMenu":{"Actions":{"moreActions":"More actions"},"RollupActions":{"rollupButton":"View actions"}},"ActionList":{"SearchField":{"clearButtonLabel":"Clear","search":"Search","placeholder":"Search actions"}},"Avatar":{"label":"Avatar","labelWithInitials":"Avatar with initials {initials}"},"Autocomplete":{"spinnerAccessibilityLabel":"Loading","ellipsis":"{content}…"},"Badge":{"PROGRESS_LABELS":{"incomplete":"Incomplete","partiallyComplete":"Partially complete","complete":"Complete"},"TONE_LABELS":{"info":"Info","success":"Success","warning":"Warning","critical":"Critical","attention":"Attention","new":"New","readOnly":"Read-only","enabled":"Enabled"},"progressAndTone":"{toneLabel} {progressLabel}"},"Banner":{"dismissButton":"Dismiss notification"},"Button":{"spinnerAccessibilityLabel":"Loading"},"Common":{"checkbox":"checkbox","undo":"Undo","cancel":"Cancel","clear":"Clear","close":"Close","submit":"Submit","more":"More"},"ContextualSaveBar":{"save":"Save","discard":"Discard"},"DataTable":{"sortAccessibilityLabel":"sort {direction} by","navAccessibilityLabel":"Scroll table {direction} one column","totalsRowHeading":"Totals","totalRowHeading":"Total"},"DatePicker":{"previousMonth":"Show previous month, {previousMonthName} {showPreviousYear}","nextMonth":"Show next month, {nextMonth} {nextYear}","today":"Today ","start":"Start of range","end":"End of range","months":{"january":"January","february":"February","march":"March","april":"April","may":"May","june":"June","july":"July","august":"August","september":"September","october":"October","november":"November","december":"December"},"days":{"monday":"Monday","tuesday":"Tuesday","wednesday":"Wednesday","thursday":"Thursday","friday":"Friday","saturday":"Saturday","sunday":"Sunday"},"daysAbbreviated":{"monday":"Mo","tuesday":"Tu","wednesday":"We","thursday":"Th","friday":"Fr","saturday":"Sa","sunday":"Su"}},"DiscardConfirmationModal":{"title":"Discard all unsaved changes","message":"If you discard changes, you’ll delete any edits you made since you last saved.","primaryAction":"Discard changes","secondaryAction":"Continue editing"},"DropZone":{"single":{"overlayTextFile":"Drop file to upload","overlayTextImage":"Drop image to upload","overlayTextVideo":"Drop video to upload","actionTitleFile":"Add file","actionTitleImage":"Add image","actionTitleVideo":"Add video","actionHintFile":"or drop file to upload","actionHintImage":"or drop image to upload","actionHintVideo":"or drop video to upload","labelFile":"Upload file","labelImage":"Upload image","labelVideo":"Upload video"},"allowMultiple":{"overlayTextFile":"Drop files to upload","overlayTextImage":"Drop images to upload","overlayTextVideo":"Drop videos to upload","actionTitleFile":"Add files","actionTitleImage":"Add images","actionTitleVideo":"Add videos","actionHintFile":"or drop files to upload","actionHintImage":"or drop images to upload","actionHintVideo":"or drop videos to upload","labelFile":"Upload files","labelImage":"Upload images","labelVideo":"Upload videos"},"errorOverlayTextFile":"File type is not valid","errorOverlayTextImage":"Image type is not valid","errorOverlayTextVideo":"Video type is not valid"},"EmptySearchResult":{"altText":"Empty search results"},"Frame":{"skipToContent":"Skip to content","navigationLabel":"Navigation","Navigation":{"closeMobileNavigationLabel":"Close navigation"}},"FullscreenBar":{"back":"Back","accessibilityLabel":"Exit fullscreen mode"},"Filters":{"moreFilters":"More filters","moreFiltersWithCount":"More filters ({count})","filter":"Filter {resourceName}","noFiltersApplied":"No filters applied","cancel":"Cancel","done":"Done","clearAllFilters":"Clear all filters","clear":"Clear","clearLabel":"Clear {filterName}","addFilter":"Add filter","clearFilters":"Clear all","searchInView":"in:{viewName}"},"FilterPill":{"clear":"Clear","unsavedChanges":"Unsaved changes - {label}"},"IndexFilters":{"searchFilterTooltip":"Search and filter","searchFilterTooltipWithShortcut":"Search and filter (F)","searchFilterAccessibilityLabel":"Search and filter results","sort":"Sort your results","addView":"Add a new view","newView":"Custom search","SortButton":{"ariaLabel":"Sort the results","tooltip":"Sort","title":"Sort by","sorting":{"asc":"Ascending","desc":"Descending","az":"A-Z","za":"Z-A"}},"EditColumnsButton":{"tooltip":"Edit columns","accessibilityLabel":"Customize table column order and visibility"},"UpdateButtons":{"cancel":"Cancel","update":"Update","save":"Save","saveAs":"Save as","modal":{"title":"Save view as","label":"Name","sameName":"A view with this name already exists. Please choose a different name.","save":"Save","cancel":"Cancel"}}},"IndexProvider":{"defaultItemSingular":"Item","defaultItemPlural":"Items","allItemsSelected":"All {itemsLength}+ {resourceNamePlural} are selected","selected":"{selectedItemsCount} selected","a11yCheckboxDeselectAllSingle":"Deselect {resourceNameSingular}","a11yCheckboxSelectAllSingle":"Select {resourceNameSingular}","a11yCheckboxDeselectAllMultiple":"Deselect all {itemsLength} {resourceNamePlural}","a11yCheckboxSelectAllMultiple":"Select all {itemsLength} {resourceNamePlural}"},"IndexTable":{"emptySearchTitle":"No {resourceNamePlural} found","emptySearchDescription":"Try changing the filters or search term","onboardingBadgeText":"New","resourceLoadingAccessibilityLabel":"Loading {resourceNamePlural}…","selectAllLabel":"Select all {resourceNamePlural}","selected":"{selectedItemsCount} selected","undo":"Undo","selectAllItems":"Select all {itemsLength}+ {resourceNamePlural}","selectItem":"Select {resourceName}","selectButtonText":"Select","sortAccessibilityLabel":"sort {direction} by"},"Loading":{"label":"Page loading bar"},"Modal":{"iFrameTitle":"body markup","modalWarning":"These required properties are missing from Modal: {missingProps}"},"Page":{"Header":{"rollupActionsLabel":"View actions for {title}","pageReadyAccessibilityLabel":"{title}. This page is ready"}},"Pagination":{"previous":"Previous","next":"Next","pagination":"Pagination"},"ProgressBar":{"negativeWarningMessage":"Values passed to the progress prop shouldn’t be negative. Resetting {progress} to 0.","exceedWarningMessage":"Values passed to the progress prop shouldn’t exceed 100. Setting {progress} to 100."},"ResourceList":{"sortingLabel":"Sort by","defaultItemSingular":"item","defaultItemPlural":"items","showing":"Showing {itemsCount} {resource}","showingTotalCount":"Showing {itemsCount} of {totalItemsCount} {resource}","loading":"Loading {resource}","selected":"{selectedItemsCount} selected","allItemsSelected":"All {itemsLength}+ {resourceNamePlural} in your store are selected","allFilteredItemsSelected":"All {itemsLength}+ {resourceNamePlural} in this filter are selected","selectAllItems":"Select all {itemsLength}+ {resourceNamePlural} in your store","selectAllFilteredItems":"Select all {itemsLength}+ {resourceNamePlural} in this filter","emptySearchResultTitle":"No {resourceNamePlural} found","emptySearchResultDescription":"Try changing the filters or search term","selectButtonText":"Select","a11yCheckboxDeselectAllSingle":"Deselect {resourceNameSingular}","a11yCheckboxSelectAllSingle":"Select {resourceNameSingular}","a11yCheckboxDeselectAllMultiple":"Deselect all {itemsLength} {resourceNamePlural}","a11yCheckboxSelectAllMultiple":"Select all {itemsLength} {resourceNamePlural}","Item":{"actionsDropdownLabel":"Actions for {accessibilityLabel}","actionsDropdown":"Actions dropdown","viewItem":"View details for {itemName}"},"BulkActions":{"actionsActivatorLabel":"Actions","moreActionsActivatorLabel":"More actions"}},"SkeletonPage":{"loadingLabel":"Page loading"},"Tabs":{"newViewAccessibilityLabel":"Create new view","newViewTooltip":"Create view","toggleTabsLabel":"More views","Tab":{"rename":"Rename view","duplicate":"Duplicate view","edit":"Edit view","editColumns":"Edit columns","delete":"Delete view","copy":"Copy of {name}","deleteModal":{"title":"Delete view?","description":"This can’t be undone. {viewName} view will no longer be available in your admin.","cancel":"Cancel","delete":"Delete view"}},"RenameModal":{"title":"Rename view","label":"Name","cancel":"Cancel","create":"Save","errors":{"sameName":"A view with this name already exists. Please choose a different name."}},"DuplicateModal":{"title":"Duplicate view","label":"Name","cancel":"Cancel","create":"Create view","errors":{"sameName":"A view with this name already exists. Please choose a different name."}},"CreateViewModal":{"title":"Create new view","label":"Name","cancel":"Cancel","create":"Create view","errors":{"sameName":"A view with this name already exists. Please choose a different name."}}},"Tag":{"ariaLabel":"Remove {children}"},"TextField":{"characterCount":"{count} characters","characterCountWithMaxLength":"{count} of {limit} characters used"},"TooltipOverlay":{"accessibilityLabel":"Tooltip: {label}"},"TopBar":{"toggleMenuLabel":"Toggle menu","SearchField":{"clearButtonLabel":"Clear","search":"Search"}},"MediaCard":{"dismissButton":"Dismiss","popoverButton":"Actions"},"VideoThumbnail":{"playButtonA11yLabel":{"default":"Play video","defaultWithDuration":"Play video of length {duration}","duration":{"hours":{"other":{"only":"{hourCount} hours","andMinutes":"{hourCount} hours and {minuteCount} minutes","andMinute":"{hourCount} hours and {minuteCount} minute","minutesAndSeconds":"{hourCount} hours, {minuteCount} minutes, and {secondCount} seconds","minutesAndSecond":"{hourCount} hours, {minuteCount} minutes, and {secondCount} second","minuteAndSeconds":"{hourCount} hours, {minuteCount} minute, and {secondCount} seconds","minuteAndSecond":"{hourCount} hours, {minuteCount} minute, and {secondCount} second","andSeconds":"{hourCount} hours and {secondCount} seconds","andSecond":"{hourCount} hours and {secondCount} second"},"one":{"only":"{hourCount} hour","andMinutes":"{hourCount} hour and {minuteCount} minutes","andMinute":"{hourCount} hour and {minuteCount} minute","minutesAndSeconds":"{hourCount} hour, {minuteCount} minutes, and {secondCount} seconds","minutesAndSecond":"{hourCount} hour, {minuteCount} minutes, and {secondCount} second","minuteAndSeconds":"{hourCount} hour, {minuteCount} minute, and {secondCount} seconds","minuteAndSecond":"{hourCount} hour, {minuteCount} minute, and {secondCount} second","andSeconds":"{hourCount} hour and {secondCount} seconds","andSecond":"{hourCount} hour and {secondCount} second"}},"minutes":{"other":{"only":"{minuteCount} minutes","andSeconds":"{minuteCount} minutes and {secondCount} seconds","andSecond":"{minuteCount} minutes and {secondCount} second"},"one":{"only":"{minuteCount} minute","andSeconds":"{minuteCount} minute and {secondCount} seconds","andSecond":"{minuteCount} minute and {secondCount} second"}},"seconds":{"other":"{secondCount} seconds","one":"{secondCount} second"}}}}}');
const translations = {
  Polaris
};
const links = () => [{
  rel: "stylesheet",
  href: polarisStyles
}];
const loader$c = async ({
  request
}) => {
  await authenticate.admin(request);
  return {
    apiKey: process.env.SHOPIFY_API_KEY || ""
  };
};
const app = UNSAFE_withComponentProps(function App3() {
  const {
    apiKey
  } = useLoaderData();
  return /* @__PURE__ */ jsx(AppProvider, {
    embedded: true,
    apiKey,
    children: /* @__PURE__ */ jsxs(AppProvider$1, {
      i18n: translations,
      children: [/* @__PURE__ */ jsxs(NavMenu, {
        children: [/* @__PURE__ */ jsx(Link, {
          to: "/app",
          rel: "home",
          children: "Home"
        }), /* @__PURE__ */ jsx(Link, {
          to: "/app/additional",
          children: "Loyalty program"
        }), /* @__PURE__ */ jsx(Link, {
          to: "/app/vip_tier",
          children: "VIP Tier"
        }), /* @__PURE__ */ jsx(Link, {
          to: "/app/customers",
          children: "Customers"
        }), /* @__PURE__ */ jsx(Link, {
          to: "/app/referrals",
          children: "Referrals"
        }), /* @__PURE__ */ jsx(Link, {
          to: "/app/customize_storefront",
          children: "Customize Storefront"
        })]
      }), /* @__PURE__ */ jsx(Outlet, {})]
    })
  });
});
const ErrorBoundary = UNSAFE_withErrorBoundaryProps(function ErrorBoundary2() {
  return boundary.error(useRouteError());
});
const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
const route11 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ErrorBoundary,
  default: app,
  headers,
  links,
  loader: loader$c
}, Symbol.toStringTag, { value: "Module" }));
const action$9 = async ({
  request
}) => {
  const {
    session
  } = await authenticate.admin(request);
  const shop = session.shop;
  const formData = await request.formData();
  const actionType = formData.get("action");
  if (actionType === "setAppEmbed") {
    await prisma.settings.upsert({
      where: {
        shop
      },
      update: {
        appEmbed: true
      },
      create: {
        shop,
        appEmbed: true
      }
    });
    return {
      success: true
    };
  }
  return null;
};
const loader$b = async ({
  request
}) => {
  const {
    session
  } = await authenticate.admin(request);
  const shop = session.shop;
  let settings = await prisma.settings.findUnique({
    where: {
      shop
    }
  });
  if (!settings) {
    settings = await prisma.settings.create({
      data: {
        shop,
        appEmbed: false
      }
    });
  }
  return {
    settings
  };
};
const app_customize_storefront = UNSAFE_withComponentProps(function CustomizeStorefront() {
  const navigate = useNavigate();
  const {
    settings
  } = useLoaderData();
  const submit = useSubmit();
  const [isEmbedModalOpen, setIsEmbedModalOpen] = useState(false);
  const sections = [{
    title: "Customize how your loyalty program appears on the storefront",
    items: [{
      title: "General style",
      description: "Customize the color and style of the app embed and app blocks.",
      status: null,
      image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/general-style.png?v=1731654321",
      // Placeholder or upload asset
      url: "/app/general_style"
    }, {
      title: "Dedicated loyalty page",
      description: "Encourage customers to sign up, show ways to earn and redeem with a dedicated page.",
      status: (settings == null ? void 0 : settings.dedicatedPage) ? "Active" : "Inactive",
      image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/dedicated-page.png?v=1731654321",
      url: "/app/dedicated_page"
    }, {
      title: "Product page: Earning points",
      description: "Show the number of points the customer will earn on the purchase.",
      status: (settings == null ? void 0 : settings.productPage) ? "Active" : "Inactive",
      image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/product-page.png?v=1731654321",
      url: "/app/product_earning"
    }, {
      title: "Translate rules & benefits",
      description: "Translate texts like earn/redeem rule names, vip tiers, memberships and referral benefits",
      status: null,
      image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/translate.png?v=1731654321",
      url: "/app/translate"
    }]
  }, {
    title: "New customer accounts",
    items: [{
      title: "Orders & Profile page: Point balance",
      description: "Show the point balance on the Orders and/or Profile page.",
      status: (settings == null ? void 0 : settings.customerAccounts) ? "Active" : "Inactive",
      image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/orders-profile-page.png?v=1731654321",
      upgrade: true
    }]
  }];
  return /* @__PURE__ */ jsx(Page, {
    title: "Customize storefront",
    children: /* @__PURE__ */ jsxs(BlockStack, {
      gap: "500",
      children: [/* @__PURE__ */ jsxs(InlineStack, {
        align: "start",
        children: [/* @__PURE__ */ jsx(Button, {
          onClick: () => setIsEmbedModalOpen(true),
          children: "App Embed"
        }), /* @__PURE__ */ jsx(Box, {
          paddingInlineStart: "200",
          children: /* @__PURE__ */ jsx(Badge, {
            tone: settings.appEmbed ? "success" : void 0,
            children: settings.appEmbed ? "Active" : "Inactive"
          })
        })]
      }), /* @__PURE__ */ jsx(Modal, {
        open: isEmbedModalOpen,
        onClose: () => setIsEmbedModalOpen(false),
        title: "App Embed Status",
        primaryAction: {
          content: "Go to Embed",
          onAction: () => {
            window.open(`https://${settings.shop}/admin/themes/current/editor?context=apps`, "_blank");
            setIsEmbedModalOpen(false);
          }
        },
        secondaryActions: [{
          content: "Already Embed",
          onAction: () => {
            submit({
              action: "setAppEmbed"
            }, {
              method: "post"
            });
            setIsEmbedModalOpen(false);
          }
        }],
        children: /* @__PURE__ */ jsx(Modal.Section, {
          children: /* @__PURE__ */ jsx("p", {
            children: "Please confirm if you have enabled the App Embed in your theme settings."
          })
        })
      }), sections.map((section, sectionIndex) => /* @__PURE__ */ jsx(Box, {
        children: /* @__PURE__ */ jsxs(BlockStack, {
          gap: "400",
          children: [/* @__PURE__ */ jsx(Text, {
            as: "h3",
            variant: "headingMd",
            fontWeight: "bold",
            children: section.title
          }), section.banner && /* @__PURE__ */ jsx(Banner, {
            tone: "info",
            icon: InfoIcon,
            children: /* @__PURE__ */ jsx("p", {
              children: section.banner
            })
          }), /* @__PURE__ */ jsx(Grid, {
            children: section.items.map((item, index2) => /* @__PURE__ */ jsx(Grid.Cell, {
              columnSpan: {
                xs: 6,
                sm: 6,
                md: 4,
                lg: 4,
                xl: 4
              },
              children: /* @__PURE__ */ jsx(Card, {
                padding: "0",
                children: /* @__PURE__ */ jsxs(BlockStack, {
                  gap: "0",
                  children: [/* @__PURE__ */ jsx(Box, {
                    background: "bg-surface-secondary",
                    minHeight: "150px",
                    borderEndStartRadius: "0",
                    borderEndEndRadius: "0",
                    children: /* @__PURE__ */ jsx("div", {
                      style: {
                        height: "150px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "#f1f2f4"
                      },
                      children: /* @__PURE__ */ jsx("svg", {
                        width: "60",
                        height: "60",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        xmlns: "http://www.w3.org/2000/svg",
                        children: /* @__PURE__ */ jsx("path", {
                          d: "M21 16V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V16M3 16V8C3 7.44772 3.44772 7 4 7H20C20.5523 7 21 7.44772 21 8V16M3 16H21M7 7V3M17 7V3",
                          stroke: "#8c9196",
                          strokeWidth: "2",
                          strokeLinecap: "round",
                          strokeLinejoin: "round"
                        })
                      })
                    })
                  }), /* @__PURE__ */ jsx(Box, {
                    padding: "400",
                    children: /* @__PURE__ */ jsxs(BlockStack, {
                      gap: "200",
                      children: [/* @__PURE__ */ jsxs(InlineStack, {
                        align: "space-between",
                        children: [/* @__PURE__ */ jsx(Text, {
                          as: "h3",
                          variant: "headingSm",
                          fontWeight: "bold",
                          children: item.title
                        }), item.status && /* @__PURE__ */ jsx(Badge, {
                          children: item.status
                        })]
                      }), /* @__PURE__ */ jsx("div", {
                        style: {
                          minHeight: "40px"
                        },
                        children: /* @__PURE__ */ jsx(Text, {
                          as: "p",
                          variant: "bodyMd",
                          tone: "subdued",
                          children: item.description
                        })
                      }), /* @__PURE__ */ jsx(InlineStack, {
                        gap: "200",
                        children: /* @__PURE__ */ jsx(Button, {
                          onClick: () => item.url && navigate(item.url),
                          children: "Customize"
                        })
                      })]
                    })
                  })]
                })
              })
            }, index2))
          })]
        })
      }, sectionIndex))]
    })
  });
});
const route12 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$9,
  default: app_customize_storefront,
  loader: loader$b
}, Symbol.toStringTag, { value: "Module" }));
const loader$a = async ({
  request
}) => {
  const {
    session
  } = await authenticate.admin(request);
  const shop = session.shop;
  let settings = await prisma.settings.findUnique({
    where: {
      shop
    }
  });
  if (!settings) {
    settings = await prisma.settings.create({
      data: {
        shop
      }
    });
  }
  return {
    settings
  };
};
const action$8 = async ({
  request
}) => {
  const {
    session
  } = await authenticate.admin(request);
  const formData = await request.formData();
  JSON.parse(formData.get("payload"));
  await prisma.settings.update({
    where: {
      shop: session.shop
    },
    data: {
      // We are reusing existing settings fields or you might need to add specific ones to Prisma schema
      // For now, we save it as JSON in a generic or specific field if it exists. 
      // Assuming we just want to show the page works.
    }
  });
  return {
    success: true
  };
};
const app_product_earning = UNSAFE_withComponentProps(function ProductPageEarningPoints() {
  const {
    settings
  } = useLoaderData();
  const submit = useSubmit();
  const navigation = useNavigation();
  const isSaving = navigation.state === "submitting";
  const [enabled, setEnabled] = useState(true);
  const [message, setMessage] = useState("You'll earn {points} points on this purchase. 🎉");
  const [iconColor, setIconColor] = useState("#F7C56F");
  const handleSave = () => {
    const payload = {
      enabled,
      message,
      iconColor
    };
    submit({
      payload: JSON.stringify(payload)
    }, {
      method: "post"
    });
  };
  return /* @__PURE__ */ jsx(Page, {
    backAction: {
      content: "Customize Storefront",
      url: "/app/customize_storefront"
    },
    title: "Product page: Earning points",
    primaryAction: {
      content: "Save",
      onAction: handleSave,
      loading: isSaving
    },
    children: /* @__PURE__ */ jsx(Layout, {
      children: /* @__PURE__ */ jsx(Layout.Section, {
        children: /* @__PURE__ */ jsxs(BlockStack, {
          gap: "500",
          children: [/* @__PURE__ */ jsxs(Banner, {
            tone: "info",
            children: [/* @__PURE__ */ jsx("p", {
              children: "This widget displays the estimated points a customer will earn when purchasing a specific product."
            }), /* @__PURE__ */ jsx("p", {
              children: `Make sure to add the "You'll Earn Widget" block in your Shopify Theme Editor under the Product Information section.`
            })]
          }), /* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "400",
              children: [/* @__PURE__ */ jsx(Text, {
                as: "h3",
                variant: "headingMd",
                children: "Widget Settings"
              }), /* @__PURE__ */ jsx(Checkbox, {
                label: "Enable earning points widget on product page",
                checked: enabled,
                onChange: setEnabled
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Display Message",
                value: message,
                onChange: setMessage,
                autoComplete: "off",
                helpText: "Use {points} as a placeholder for the calculated points."
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Icon Color (Hex)",
                value: iconColor,
                onChange: setIconColor,
                autoComplete: "off"
              })]
            })
          })]
        })
      })
    })
  });
});
const route13 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$8,
  default: app_product_earning,
  loader: loader$a
}, Symbol.toStringTag, { value: "Module" }));
async function loader$9({
  request
}) {
  await authenticate.admin(request);
  const tiers = await prisma.vipTier.findMany({
    orderBy: {
      entryPoints: "asc"
    },
    include: {
      benefits: true
    }
  });
  return data({
    tiers
  });
}
async function action$7({
  request
}) {
  const {
    admin,
    session
  } = await authenticate.admin(request);
  await request.formData();
  const tiers = await prisma.vipTier.findMany({
    orderBy: {
      entryPoints: "asc"
    },
    include: {
      benefits: true
    }
  });
  const tiersJson = tiers.map((tier) => {
    const benefits = tier.benefits.map((b) => {
      let val = {};
      try {
        val = JSON.parse(b.value || "{}");
      } catch (e) {
      }
      let title = b.type;
      switch (b.type) {
        case "AMOUNT_DISCOUNT":
          title = `$${val.amount} off`;
          break;
        case "PERCENTAGE_OFF":
          title = `${val.percentage}% off`;
          break;
        case "FREE_SHIPPING":
          title = `Free Shipping`;
          break;
        case "PRODUCT_COLLECTION":
          title = `Free Product`;
          break;
        case "BONUS_POINTS":
          title = `${val.points} Bonus Points`;
          break;
      }
      return {
        title,
        type: b.type,
        value: val
      };
    });
    return {
      name: tier.name,
      description: tier.description,
      threshold: tier.entryPoints,
      benefits,
      // Now an array of objects
      icon: tier.icon,
      defaultIcon: tier.defaultIcon || "bronze"
    };
  });
  const shopData = await admin.graphql(`{ shop { id } }`);
  const shopJson = await shopData.json();
  const shopId = shopJson.data.shop.id;
  await admin.graphql(`#graphql
    mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
      metafieldsSet(metafields: $metafields) {
        metafields {
          id
          namespace
          key
        }
        userErrors {
          field
          message
        }
      }
    }`, {
    variables: {
      metafields: [{
        ownerId: shopId,
        namespace: "loyalty",
        key: "vip_tiers",
        type: "json",
        value: JSON.stringify(tiersJson)
      }]
    }
  });
  return {
    success: true
  };
}
const app_vip_tier__index = UNSAFE_withComponentProps(function VIPTier() {
  const {
    tiers
  } = useLoaderData();
  const navigate = useNavigate();
  const submit = useSubmit();
  const [status, setStatus] = useState("disabled");
  const [calculation, setCalculation] = useState("total_earned");
  const [expiry, setExpiry] = useState("never");
  const [pointsAway, setPointsAway] = useState("");
  const [productDiscount, setProductDiscount] = useState(false);
  const [orderDiscount, setOrderDiscount] = useState(false);
  const [freeShipping, setFreeShipping] = useState(false);
  const isSaving = useNavigation().state === "submitting";
  return /* @__PURE__ */ jsx(Page, {
    title: "VIP Tiers",
    primaryAction: {
      content: "Save",
      onAction: () => submit(null, {
        method: "post"
      }),
      loading: isSaving
    },
    children: /* @__PURE__ */ jsxs(BlockStack, {
      gap: "500",
      children: [/* @__PURE__ */ jsx(Card, {
        children: /* @__PURE__ */ jsxs(BlockStack, {
          gap: "400",
          children: [/* @__PURE__ */ jsxs(InlineStack, {
            align: "space-between",
            children: [/* @__PURE__ */ jsxs(Text, {
              as: "h2",
              variant: "bodyMd",
              fontWeight: "medium",
              children: ["2/6 Steps ", /* @__PURE__ */ jsx("strong", {
                children: "Set up points program"
              })]
            }), /* @__PURE__ */ jsxs(InlineStack, {
              gap: "200",
              children: [/* @__PURE__ */ jsx(Button, {
                size: "slim",
                children: "Skip"
              }), /* @__PURE__ */ jsx(Button, {
                variant: "primary",
                size: "slim",
                tone: "critical",
                children: "Next"
              })]
            })]
          }), /* @__PURE__ */ jsx(ProgressBar, {
            progress: 33,
            size: "small",
            tone: "highlight"
          })]
        })
      }), /* @__PURE__ */ jsxs(Layout, {
        children: [/* @__PURE__ */ jsx(Layout.Section, {
          children: /* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "400",
              children: [/* @__PURE__ */ jsx(Text, {
                as: "h3",
                variant: "headingSm",
                children: "VIP Tiers"
              }), /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                children: [tiers.length === 0 ? /* @__PURE__ */ jsx(Text, {
                  as: "p",
                  variant: "bodyMd",
                  tone: "subdued",
                  children: "No VIP tiers created yet. Add your first tier to get started."
                }) : tiers.map((tier, index2) => /* @__PURE__ */ jsxs(Box, {
                  paddingBlockEnd: "400",
                  children: [/* @__PURE__ */ jsx(BlockStack, {
                    gap: "200",
                    children: /* @__PURE__ */ jsxs(InlineStack, {
                      align: "space-between",
                      children: [/* @__PURE__ */ jsxs(BlockStack, {
                        gap: "200",
                        children: [/* @__PURE__ */ jsx(Text, {
                          as: "h3",
                          variant: "headingSm",
                          fontWeight: "bold",
                          children: tier.name
                        }), /* @__PURE__ */ jsxs(Text, {
                          as: "p",
                          variant: "bodyMd",
                          tone: "subdued",
                          children: ["Earn ", tier.entryPoints, " points • ", tier.benefits.length, " benefits"]
                        })]
                      }), /* @__PURE__ */ jsx(Button, {
                        variant: "plain",
                        onClick: () => navigate(`/app/vip_tier/${tier.id}`),
                        children: "Edit"
                      })]
                    })
                  }), index2 < tiers.length - 1 && /* @__PURE__ */ jsx(Box, {
                    paddingBlockStart: "400",
                    children: /* @__PURE__ */ jsx(Divider, {})
                  })]
                }, tier.id)), /* @__PURE__ */ jsx(InlineStack, {
                  align: "end",
                  children: /* @__PURE__ */ jsx(Button, {
                    variant: "primary",
                    tone: "critical",
                    onClick: () => navigate("/app/vip_tier/new"),
                    children: "Add VIP Tier"
                  })
                })]
              })]
            })
          })
        }), /* @__PURE__ */ jsx(Layout.Section, {
          variant: "oneThird",
          children: /* @__PURE__ */ jsxs(BlockStack, {
            gap: "500",
            children: [/* @__PURE__ */ jsx(Card, {
              children: /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                children: [/* @__PURE__ */ jsx(Text, {
                  as: "h3",
                  variant: "headingSm",
                  children: "Status"
                }), /* @__PURE__ */ jsx(Select, {
                  label: "Status",
                  labelHidden: true,
                  options: [{
                    label: "Disabled",
                    value: "disabled"
                  }, {
                    label: "Enabled",
                    value: "enabled"
                  }],
                  value: status,
                  onChange: setStatus,
                  disabled: true
                }), /* @__PURE__ */ jsx(Text, {
                  as: "p",
                  variant: "bodyMd",
                  tone: "subdued",
                  children: "VIP tier calculation will start when the program is enabled"
                }), /* @__PURE__ */ jsx(InlineStack, {
                  children: /* @__PURE__ */ jsx(Button, {
                    children: "Upgrade"
                  })
                })]
              })
            }), /* @__PURE__ */ jsx(Card, {
              children: /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                children: [/* @__PURE__ */ jsx(Text, {
                  as: "h3",
                  variant: "headingSm",
                  children: "Tiers calculation"
                }), /* @__PURE__ */ jsx(Text, {
                  as: "p",
                  variant: "bodyMd",
                  tone: "subdued",
                  children: "Calculate tiers based on"
                }), /* @__PURE__ */ jsxs(BlockStack, {
                  gap: "200",
                  children: [/* @__PURE__ */ jsx(RadioButton, {
                    label: "Total points earned",
                    checked: calculation === "total_earned",
                    id: "total_earned",
                    name: "calculation",
                    onChange: () => setCalculation("total_earned")
                  }), /* @__PURE__ */ jsx(RadioButton, {
                    label: "Total amount spent",
                    checked: calculation === "total_spent",
                    id: "total_spent",
                    name: "calculation",
                    onChange: () => setCalculation("total_spent")
                  }), /* @__PURE__ */ jsx(RadioButton, {
                    label: "Custom",
                    checked: calculation === "custom",
                    id: "custom",
                    name: "calculation",
                    helpText: "Set tiers manually or via Shopify Flow",
                    onChange: () => setCalculation("custom")
                  })]
                })]
              })
            }), /* @__PURE__ */ jsx(Card, {
              children: /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                children: [/* @__PURE__ */ jsx(Text, {
                  as: "h3",
                  variant: "headingSm",
                  children: "Tier progress expiry"
                }), /* @__PURE__ */ jsx(Text, {
                  as: "p",
                  variant: "bodyMd",
                  tone: "subdued",
                  children: "Set when tier progress should reset"
                }), /* @__PURE__ */ jsxs(BlockStack, {
                  gap: "200",
                  children: [/* @__PURE__ */ jsx(RadioButton, {
                    label: "Never reset",
                    checked: expiry === "never",
                    id: "never_reset",
                    name: "expiry",
                    onChange: () => setExpiry("never")
                  }), /* @__PURE__ */ jsx(RadioButton, {
                    label: "End of the calendar year",
                    checked: expiry === "calendar_year",
                    id: "calendar_year",
                    name: "expiry",
                    onChange: () => setExpiry("calendar_year")
                  }), /* @__PURE__ */ jsx(RadioButton, {
                    label: "After X months",
                    checked: expiry === "months",
                    id: "after_months",
                    name: "expiry",
                    onChange: () => setExpiry("months")
                  })]
                })]
              })
            }), /* @__PURE__ */ jsx(Card, {
              children: /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                children: [/* @__PURE__ */ jsx(Text, {
                  as: "h3",
                  variant: "headingSm",
                  children: "Approaching next tier trigger"
                }), /* @__PURE__ */ jsx(Text, {
                  as: "p",
                  variant: "bodyMd",
                  tone: "subdued",
                  children: 'Set when to send the "approaching next tier" Shopify Flow trigger'
                }), /* @__PURE__ */ jsx(TextField, {
                  label: "Points away",
                  labelHidden: true,
                  value: pointsAway,
                  onChange: setPointsAway,
                  autoComplete: "off",
                  suffix: "points away",
                  align: "right"
                })]
              })
            }), /* @__PURE__ */ jsx(Card, {
              children: /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                children: [/* @__PURE__ */ jsx(Text, {
                  as: "h3",
                  variant: "headingSm",
                  children: "Additional automatic discount settings"
                }), /* @__PURE__ */ jsx(Text, {
                  as: "p",
                  variant: "bodyMd",
                  tone: "subdued",
                  children: "Combine with other discounts"
                }), /* @__PURE__ */ jsxs(BlockStack, {
                  gap: "200",
                  children: [/* @__PURE__ */ jsx(Checkbox, {
                    label: "Product discount",
                    checked: productDiscount,
                    onChange: setProductDiscount
                  }), /* @__PURE__ */ jsx(Checkbox, {
                    label: "Order discount",
                    checked: orderDiscount,
                    onChange: setOrderDiscount
                  }), /* @__PURE__ */ jsx(Checkbox, {
                    label: "Free shipping",
                    checked: freeShipping,
                    onChange: setFreeShipping
                  })]
                })]
              })
            })]
          })
        })]
      })]
    })
  });
});
const route14 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$7,
  default: app_vip_tier__index,
  loader: loader$9
}, Symbol.toStringTag, { value: "Module" }));
const loader$8 = async ({
  request
}) => {
  var _a2, _b;
  const {
    admin,
    session
  } = await authenticate.admin(request);
  const response = await admin.graphql(`#graphql
    query getShopData {
      shopLocales {
        locale
        name
        primary
        published
      }
      shop {
        metafield(namespace: "loyalty", key: "dedicated_page_content") {
          value
        }
      }
    }`);
  const responseJson = await response.json();
  const locales = responseJson.data.shopLocales;
  const metafieldContent = ((_b = (_a2 = responseJson.data.shop) == null ? void 0 : _a2.metafield) == null ? void 0 : _b.value) ? JSON.parse(responseJson.data.shop.metafield.value) : null;
  let settings = await prisma.settings.findUnique({
    where: {
      shop: session.shop
    }
  });
  return {
    locales,
    settings,
    initialTranslations: metafieldContent
  };
};
const action$6 = async ({
  request
}) => {
  var _a2, _b, _c;
  const {
    admin,
    session
  } = await authenticate.admin(request);
  const formData = await request.formData();
  const payload = formData.get("payload");
  const shopResponse = await admin.graphql(`#graphql
    query {
      shop {
        id
      }
    }`);
  const shopData = await shopResponse.json();
  const shopId = shopData.data.shop.id;
  const response = await admin.graphql(`#graphql
    mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
      metafieldsSet(metafields: $metafields) {
        metafields {
          id
        }
        userErrors {
          field
          message
        }
      }
    }`, {
    variables: {
      metafields: [{
        namespace: "loyalty",
        key: "dedicated_page_content",
        type: "json",
        value: payload,
        ownerId: shopId
      }]
    }
  });
  const responseJson = await response.json();
  if (((_c = (_b = (_a2 = responseJson.data) == null ? void 0 : _a2.metafieldsSet) == null ? void 0 : _b.userErrors) == null ? void 0 : _c.length) > 0) {
    return {
      success: false,
      errors: responseJson.data.metafieldsSet.userErrors
    };
  }
  return {
    success: true
  };
};
const app_dedicated_page = UNSAFE_withComponentProps(function DedicatedLoyaltyPage() {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w;
  const {
    locales,
    initialTranslations
  } = useLoaderData();
  const submit = useSubmit();
  const navigation = useNavigation();
  const navigate = useNavigate();
  const isSaving = navigation.state === "submitting";
  const [selectedLanguage, setSelectedLanguage] = useState(((_a2 = locales.find((l) => l.primary)) == null ? void 0 : _a2.locale) || "en");
  const [translations2, setTranslations] = useState(initialTranslations || {
    en: {
      loggedOutPopup: {
        title: "Join our Loyalty Program for rewards",
        subtitle: "Earn points and redeem them for rewards",
        joinButton: "Join program",
        loginButton: "Log in"
      },
      loggedInPopup: {
        title: "Hi %first_name%,",
        pointBalance: "You have: %point_balance% %points_name%",
        vipStatus: "VIP Status: %Tier_name%",
        subtitle: "Redeem your points for rewards",
        viewRewardsButton: "View rewards",
        earnPointsButton: "Earn points"
      },
      howItWorks: {
        title: "How it works",
        subtitle: "Join our loyalty program for exclusive rewards",
        step1_title: "Sign up",
        step1_desc: "Create an account on our store and get 200 points.",
        step2_title: "Earn points",
        step2_desc: "Place an order and earn 1 point for every $1 spend.",
        step3_title: "Get rewards",
        step3_desc: "Redeem your points for discounts."
      },
      waysToEarn: {
        title: "Ways to earn",
        subtitle: "Earn points with these actions"
      },
      waysToRedeem: {
        title: "Ways to redeem",
        subtitle: "Redeem your points for these discounts and use the discount code"
      }
    }
  });
  const languageOptions = locales.map((lang) => ({
    label: `${lang.name} ${lang.primary ? "(Default)" : ""}`,
    value: lang.locale
  }));
  const handleTranslationChange = (section, field, value) => {
    setTranslations((prev) => {
      var _a3;
      return {
        ...prev,
        [selectedLanguage]: {
          ...prev[selectedLanguage],
          [section]: {
            ...(_a3 = prev[selectedLanguage]) == null ? void 0 : _a3[section],
            [field]: value
          }
        }
      };
    });
  };
  const currentT = translations2[selectedLanguage] || {};
  const handleSave = () => {
    submit({
      payload: JSON.stringify({
        translations: translations2
      })
    }, {
      method: "post"
    });
  };
  return /* @__PURE__ */ jsx(Page, {
    backAction: {
      content: "Customize Storefront",
      onAction: () => navigate("/app/customize_storefront")
    },
    title: "Dedicated loyalty page",
    primaryAction: {
      content: "Save",
      onAction: handleSave,
      loading: isSaving
    },
    children: /* @__PURE__ */ jsx(Layout, {
      children: /* @__PURE__ */ jsx(Layout.Section, {
        children: /* @__PURE__ */ jsxs(BlockStack, {
          gap: "500",
          children: [/* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "400",
              children: [/* @__PURE__ */ jsx(Select, {
                label: "Language",
                options: languageOptions,
                value: selectedLanguage,
                onChange: setSelectedLanguage
              }), /* @__PURE__ */ jsx(Text, {
                as: "p",
                tone: "subdued",
                children: "You're editing translations for this language. Empty fields will fall back to the default language."
              })]
            })
          }), /* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "400",
              children: [/* @__PURE__ */ jsx(Text, {
                as: "h3",
                variant: "headingMd",
                children: "Logged out pop-up"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Pop-up title (not logged in)",
                value: ((_b = currentT.loggedOutPopup) == null ? void 0 : _b.title) || "",
                onChange: (v) => handleTranslationChange("loggedOutPopup", "title", v),
                autoComplete: "off"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Pop-up description (not logged in)",
                value: ((_c = currentT.loggedOutPopup) == null ? void 0 : _c.subtitle) || "",
                onChange: (v) => handleTranslationChange("loggedOutPopup", "subtitle", v),
                autoComplete: "off"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Join now button",
                value: ((_d = currentT.loggedOutPopup) == null ? void 0 : _d.joinButton) || "",
                onChange: (v) => handleTranslationChange("loggedOutPopup", "joinButton", v),
                autoComplete: "off"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Log in button",
                value: ((_e = currentT.loggedOutPopup) == null ? void 0 : _e.loginButton) || "",
                onChange: (v) => handleTranslationChange("loggedOutPopup", "loginButton", v),
                autoComplete: "off"
              })]
            })
          }), /* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "400",
              children: [/* @__PURE__ */ jsx(Text, {
                as: "h3",
                variant: "headingMd",
                children: "Logged in pop-up"
              }), /* @__PURE__ */ jsx(Text, {
                as: "p",
                tone: "subdued",
                children: "Use variables like %first_name%, %point_balance%, %points_name%, %Tier_name%"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Title",
                value: ((_f = currentT.loggedInPopup) == null ? void 0 : _f.title) || "",
                onChange: (v) => handleTranslationChange("loggedInPopup", "title", v),
                autoComplete: "off"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Point balance title",
                value: ((_g = currentT.loggedInPopup) == null ? void 0 : _g.pointBalance) || "",
                onChange: (v) => handleTranslationChange("loggedInPopup", "pointBalance", v),
                autoComplete: "off"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "VIP status title",
                value: ((_h = currentT.loggedInPopup) == null ? void 0 : _h.vipStatus) || "",
                onChange: (v) => handleTranslationChange("loggedInPopup", "vipStatus", v),
                autoComplete: "off"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Subtitle",
                value: ((_i = currentT.loggedInPopup) == null ? void 0 : _i.subtitle) || "",
                onChange: (v) => handleTranslationChange("loggedInPopup", "subtitle", v),
                autoComplete: "off"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "View rewards button",
                value: ((_j = currentT.loggedInPopup) == null ? void 0 : _j.viewRewardsButton) || "",
                onChange: (v) => handleTranslationChange("loggedInPopup", "viewRewardsButton", v),
                autoComplete: "off"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Earn points button",
                value: ((_k = currentT.loggedInPopup) == null ? void 0 : _k.earnPointsButton) || "",
                onChange: (v) => handleTranslationChange("loggedInPopup", "earnPointsButton", v),
                autoComplete: "off"
              })]
            })
          }), /* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "400",
              children: [/* @__PURE__ */ jsx(Text, {
                as: "h3",
                variant: "headingMd",
                children: "How it works"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Title",
                value: ((_l = currentT.howItWorks) == null ? void 0 : _l.title) || "",
                onChange: (v) => handleTranslationChange("howItWorks", "title", v),
                autoComplete: "off"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Subtitle",
                value: ((_m = currentT.howItWorks) == null ? void 0 : _m.subtitle) || "",
                onChange: (v) => handleTranslationChange("howItWorks", "subtitle", v),
                autoComplete: "off"
              }), /* @__PURE__ */ jsx(Divider, {}), /* @__PURE__ */ jsx(Text, {
                as: "h4",
                variant: "headingSm",
                children: "Step 1"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Title",
                value: ((_n = currentT.howItWorks) == null ? void 0 : _n.step1_title) || "",
                onChange: (v) => handleTranslationChange("howItWorks", "step1_title", v),
                autoComplete: "off"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Description",
                value: ((_o = currentT.howItWorks) == null ? void 0 : _o.step1_desc) || "",
                onChange: (v) => handleTranslationChange("howItWorks", "step1_desc", v),
                autoComplete: "off",
                multiline: 2
              }), /* @__PURE__ */ jsx(Divider, {}), /* @__PURE__ */ jsx(Text, {
                as: "h4",
                variant: "headingSm",
                children: "Step 2"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Title",
                value: ((_p = currentT.howItWorks) == null ? void 0 : _p.step2_title) || "",
                onChange: (v) => handleTranslationChange("howItWorks", "step2_title", v),
                autoComplete: "off"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Description",
                value: ((_q = currentT.howItWorks) == null ? void 0 : _q.step2_desc) || "",
                onChange: (v) => handleTranslationChange("howItWorks", "step2_desc", v),
                autoComplete: "off",
                multiline: 2
              }), /* @__PURE__ */ jsx(Divider, {}), /* @__PURE__ */ jsx(Text, {
                as: "h4",
                variant: "headingSm",
                children: "Step 3"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Title",
                value: ((_r = currentT.howItWorks) == null ? void 0 : _r.step3_title) || "",
                onChange: (v) => handleTranslationChange("howItWorks", "step3_title", v),
                autoComplete: "off"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Description",
                value: ((_s = currentT.howItWorks) == null ? void 0 : _s.step3_desc) || "",
                onChange: (v) => handleTranslationChange("howItWorks", "step3_desc", v),
                autoComplete: "off",
                multiline: 2
              })]
            })
          }), /* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "400",
              children: [/* @__PURE__ */ jsx(Text, {
                as: "h3",
                variant: "headingMd",
                children: "Ways to earn"
              }), /* @__PURE__ */ jsx(Text, {
                as: "p",
                tone: "subdued",
                children: "Show how your customers can earn points"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Title",
                value: ((_t = currentT.waysToEarn) == null ? void 0 : _t.title) || "",
                onChange: (v) => handleTranslationChange("waysToEarn", "title", v),
                autoComplete: "off"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Subtitle",
                value: ((_u = currentT.waysToEarn) == null ? void 0 : _u.subtitle) || "",
                onChange: (v) => handleTranslationChange("waysToEarn", "subtitle", v),
                autoComplete: "off"
              })]
            })
          }), /* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "400",
              children: [/* @__PURE__ */ jsx(Text, {
                as: "h3",
                variant: "headingMd",
                children: "Ways to redeem"
              }), /* @__PURE__ */ jsx(Text, {
                as: "p",
                tone: "subdued",
                children: "Show how your customers can redeem points"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Title",
                value: ((_v = currentT.waysToRedeem) == null ? void 0 : _v.title) || "",
                onChange: (v) => handleTranslationChange("waysToRedeem", "title", v),
                autoComplete: "off"
              }), /* @__PURE__ */ jsx(TextField, {
                label: "Subtitle",
                value: ((_w = currentT.waysToRedeem) == null ? void 0 : _w.subtitle) || "",
                onChange: (v) => handleTranslationChange("waysToRedeem", "subtitle", v),
                autoComplete: "off"
              })]
            })
          })]
        })
      })
    })
  });
});
const route15 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$6,
  default: app_dedicated_page,
  loader: loader$8
}, Symbol.toStringTag, { value: "Module" }));
const loader$7 = async ({
  request
}) => {
  await authenticate.admin(request);
  return null;
};
function hsbToHex$1(hsb) {
  return rgbToHex(hsbToRgb(hsb));
}
function hexToHsbSafe$1(hex) {
  try {
    return rgbToHsb(hexToRgb(hex));
  } catch (e) {
    return {
      hue: 0,
      saturation: 0,
      brightness: 0
    };
  }
}
function ColorSetting$1({
  label: label2,
  color,
  onChange
}) {
  const [popoverActive, setPopoverActive] = useState(false);
  const [hexValue, setHexValue] = useState(hsbToHex$1(color));
  useEffect(() => {
    setHexValue(hsbToHex$1(color));
  }, [color]);
  const togglePopoverActive = useCallback(() => setPopoverActive((popoverActive2) => !popoverActive2), []);
  const handleHexChange = useCallback((newValue) => {
    setHexValue(newValue);
    if (/^#[0-9A-F]{6}$/i.test(newValue)) {
      onChange(hexToHsbSafe$1(newValue));
    }
  }, [onChange]);
  const activator = /* @__PURE__ */ jsx("div", {
    onClick: togglePopoverActive,
    style: {
      width: "40px",
      height: "40px",
      borderRadius: "8px",
      backgroundColor: hsbToHex$1(color),
      border: "1px solid #e1e3e5",
      cursor: "pointer",
      flexShrink: 0
    }
  });
  return /* @__PURE__ */ jsxs(BlockStack, {
    gap: "200",
    children: [/* @__PURE__ */ jsx(Text, {
      as: "p",
      variant: "bodyMd",
      children: label2
    }), /* @__PURE__ */ jsxs(InlineStack, {
      gap: "300",
      align: "start",
      blockAlign: "center",
      children: [/* @__PURE__ */ jsx(Popover, {
        active: popoverActive,
        activator,
        onClose: togglePopoverActive,
        children: /* @__PURE__ */ jsx(Box, {
          padding: "400",
          children: /* @__PURE__ */ jsx(ColorPicker, {
            onChange,
            color
          })
        })
      }), /* @__PURE__ */ jsx("div", {
        style: {
          flexGrow: 1
        },
        children: /* @__PURE__ */ jsx(TextField, {
          label: "",
          labelHidden: true,
          value: hexValue,
          onChange: handleHexChange,
          autoComplete: "off"
        })
      })]
    })]
  });
}
const app_general_style = UNSAFE_withComponentProps(function GeneralStyle() {
  const [btnBgColor, setBtnBgColor] = useState(hexToHsbSafe$1("#1e1c31"));
  const [btnTextColor, setBtnTextColor] = useState(hexToHsbSafe$1("#ffffff"));
  const [textColor, setTextColor] = useState(hexToHsbSafe$1("#1e1c31"));
  const [bgColor, setBgColor] = useState(hexToHsbSafe$1("#e9e8ea"));
  const [btnRadius, setBtnRadius] = useState("8");
  const [customCss, setCustomCss] = useState("");
  const handleSave = () => {
    console.log("Saving settings...");
  };
  const cartPreviewStyle = {
    backgroundColor: "#ffffff",
    borderRadius: "8px",
    padding: "24px",
    boxShadow: "0 0 20px rgba(0,0,0,0.05)",
    width: "380px",
    fontFamily: '"Assistant", sans-serif',
    color: "#121212"
  };
  const widgetStyle = {
    backgroundColor: hsbToHex$1(bgColor),
    color: hsbToHex$1(textColor),
    padding: "12px 16px",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px"
  };
  const widgetBtnStyle = {
    backgroundColor: hsbToHex$1(btnBgColor),
    color: hsbToHex$1(btnTextColor),
    borderRadius: `${btnRadius}px`,
    padding: "8px 16px",
    border: "none",
    cursor: "pointer",
    fontWeight: "500",
    fontSize: "14px"
  };
  return /* @__PURE__ */ jsx(Page, {
    backAction: {
      content: "Customize storefront",
      url: "/app/customize_storefront"
    },
    title: "General style",
    primaryAction: {
      content: "Save",
      onAction: handleSave
    },
    children: /* @__PURE__ */ jsxs(Layout, {
      children: [/* @__PURE__ */ jsx(Layout.Section, {
        variant: "oneThird",
        children: /* @__PURE__ */ jsx(Card, {
          children: /* @__PURE__ */ jsxs(BlockStack, {
            gap: "500",
            children: [/* @__PURE__ */ jsx(Text, {
              as: "h2",
              variant: "headingMd",
              children: "Colors"
            }), /* @__PURE__ */ jsx(ColorSetting$1, {
              label: "Button background color",
              color: btnBgColor,
              onChange: setBtnBgColor
            }), /* @__PURE__ */ jsx(ColorSetting$1, {
              label: "Button text color",
              color: btnTextColor,
              onChange: setBtnTextColor
            }), /* @__PURE__ */ jsx(ColorSetting$1, {
              label: "Text color",
              color: textColor,
              onChange: setTextColor
            }), /* @__PURE__ */ jsx(ColorSetting$1, {
              label: "Background color",
              color: bgColor,
              onChange: setBgColor
            }), /* @__PURE__ */ jsx(TextField, {
              label: "Button radius",
              type: "number",
              value: btnRadius,
              onChange: setBtnRadius,
              suffix: "px",
              autoComplete: "off"
            }), /* @__PURE__ */ jsx(TextField, {
              label: "Add styling with custom CSS",
              value: customCss,
              onChange: setCustomCss,
              multiline: 6,
              autoComplete: "off"
            })]
          })
        })
      }), /* @__PURE__ */ jsx(Layout.Section, {
        children: /* @__PURE__ */ jsx(Card, {
          children: /* @__PURE__ */ jsxs(BlockStack, {
            gap: "400",
            children: [/* @__PURE__ */ jsx(Text, {
              as: "h2",
              variant: "headingMd",
              children: "Preview"
            }), /* @__PURE__ */ jsx(Box, {
              background: "bg-surface-secondary",
              minHeight: "600px",
              padding: "600",
              children: /* @__PURE__ */ jsxs("div", {
                style: {
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "100%"
                },
                children: [/* @__PURE__ */ jsxs("div", {
                  style: cartPreviewStyle,
                  children: [/* @__PURE__ */ jsxs("div", {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      marginBottom: "32px",
                      gap: "8px"
                    },
                    children: [/* @__PURE__ */ jsx("span", {
                      style: {
                        fontSize: "14px",
                        letterSpacing: "2px",
                        fontWeight: "600"
                      },
                      children: "CART"
                    }), /* @__PURE__ */ jsx("div", {
                      style: {
                        background: "#9fa0a3",
                        color: "white",
                        borderRadius: "50%",
                        width: "18px",
                        height: "18px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "10px"
                      },
                      children: "3"
                    })]
                  }), /* @__PURE__ */ jsxs("div", {
                    style: {
                      display: "flex",
                      gap: "16px",
                      marginBottom: "40px",
                      position: "relative"
                    },
                    children: [/* @__PURE__ */ jsx("div", {
                      style: {
                        width: "80px",
                        height: "80px",
                        background: "#f4f4f4",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      },
                      children: /* @__PURE__ */ jsx("img", {
                        src: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/bouquet.png?v=1731654321",
                        alt: "Product",
                        style: {
                          maxWidth: "100%",
                          maxHeight: "100%"
                        },
                        onError: (e) => {
                          e.currentTarget.style.display = "none";
                          e.currentTarget.parentElement.innerText = "🌷";
                        }
                      })
                    }), /* @__PURE__ */ jsxs("div", {
                      style: {
                        flexGrow: 1
                      },
                      children: [/* @__PURE__ */ jsxs("div", {
                        style: {
                          display: "flex",
                          justifyContent: "space-between",
                          marginBottom: "8px"
                        },
                        children: [/* @__PURE__ */ jsx("span", {
                          style: {
                            fontSize: "12px",
                            letterSpacing: "1px",
                            fontWeight: "600"
                          },
                          children: "DATE BOUQUET"
                        }), /* @__PURE__ */ jsx("div", {
                          style: {
                            cursor: "pointer"
                          },
                          children: /* @__PURE__ */ jsx(Icon, {
                            source: XIcon,
                            tone: "base"
                          })
                        })]
                      }), /* @__PURE__ */ jsxs("div", {
                        style: {
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "end"
                        },
                        children: [/* @__PURE__ */ jsxs("div", {
                          style: {
                            display: "flex",
                            border: "1px solid #e1e3e5",
                            padding: "4px"
                          },
                          children: [/* @__PURE__ */ jsx("div", {
                            style: {
                              padding: "0 8px",
                              cursor: "pointer"
                            },
                            children: "—"
                          }), /* @__PURE__ */ jsx("div", {
                            style: {
                              padding: "0 8px"
                            },
                            children: "1"
                          }), /* @__PURE__ */ jsx("div", {
                            style: {
                              padding: "0 8px",
                              cursor: "pointer"
                            },
                            children: "+"
                          })]
                        }), /* @__PURE__ */ jsx("span", {
                          style: {
                            color: "#8a8a8a",
                            fontWeight: "500"
                          },
                          children: "$ 50.00"
                        })]
                      })]
                    })]
                  }), /* @__PURE__ */ jsx(Divider, {}), /* @__PURE__ */ jsx("div", {
                    style: {
                      height: "32px"
                    }
                  }), /* @__PURE__ */ jsxs("div", {
                    style: widgetStyle,
                    className: "loyalty-widget",
                    children: [/* @__PURE__ */ jsxs("div", {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "12px"
                      },
                      children: [/* @__PURE__ */ jsx("div", {
                        style: {
                          background: hsbToHex$1(btnBgColor),
                          padding: "6px",
                          borderRadius: "6px",
                          display: "flex"
                        },
                        children: /* @__PURE__ */ jsxs("svg", {
                          width: "18",
                          height: "21",
                          viewBox: "0 0 18 21",
                          fill: "none",
                          xmlns: "http://www.w3.org/2000/svg",
                          children: [/* @__PURE__ */ jsx("path", {
                            d: "M16.5 4.75H1.5C0.671573 4.75 0 5.42157 0 6.25V8.25C0 9.07843 0.671573 9.75 1.5 9.75H4.5H13.5H16.5C17.3284 9.75 18 9.07843 18 8.25V6.25C18 5.42157 17.3284 4.75 16.5 4.75Z",
                            fill: hsbToHex$1(btnTextColor)
                          }), /* @__PURE__ */ jsx("path", {
                            d: "M9 3.25C9 1.86929 10.1193 0.75 11.5 0.75H12C13.1046 0.75 14 1.64543 14 2.75C14 3.85457 13.1046 4.75 12 4.75H9V3.25Z",
                            stroke: hsbToHex$1(btnTextColor),
                            strokeWidth: "1.5"
                          }), /* @__PURE__ */ jsx("path", {
                            d: "M9 3.25C9 1.86929 7.88071 0.75 6.5 0.75H6C4.89543 0.75 4 1.64543 4 2.75C4 3.85457 4.89543 4.75 6 4.75H9V3.25Z",
                            stroke: hsbToHex$1(btnTextColor),
                            strokeWidth: "1.5"
                          }), /* @__PURE__ */ jsx("path", {
                            fillRule: "evenodd",
                            clipRule: "evenodd",
                            d: "M1 11.25V16.75C1 18.9591 2.79086 20.75 5 20.75H8.2L8.2 11.25H1ZM9.7 11.25L9.7 20.75H13C15.2091 20.75 17 18.9591 17 16.75V11.25H9.7Z",
                            fill: hsbToHex$1(btnTextColor)
                          })]
                        })
                      }), /* @__PURE__ */ jsx(Text, {
                        as: "span",
                        variant: "bodyMd",
                        children: "You have: 290 points"
                      })]
                    }), /* @__PURE__ */ jsx("button", {
                      style: widgetBtnStyle,
                      children: "Rewards"
                    })]
                  }), /* @__PURE__ */ jsxs("div", {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      marginBottom: "4px"
                    },
                    children: [/* @__PURE__ */ jsx("span", {
                      style: {
                        fontSize: "14px",
                        letterSpacing: "1px"
                      },
                      children: "TOTAL"
                    }), /* @__PURE__ */ jsx("span", {
                      style: {
                        fontSize: "16px",
                        fontWeight: "600"
                      },
                      children: "$ 50.00"
                    })]
                  }), /* @__PURE__ */ jsx("div", {
                    style: {
                      textAlign: "right",
                      fontSize: "10px",
                      color: "#8a8a8a",
                      marginBottom: "24px"
                    },
                    children: "incl. 5% VAT"
                  }), /* @__PURE__ */ jsx("button", {
                    style: {
                      width: "100%",
                      background: "black",
                      color: "white",
                      padding: "16px",
                      border: "none",
                      fontSize: "11px",
                      letterSpacing: "2px",
                      fontWeight: "600",
                      cursor: "pointer"
                    },
                    children: "PROCEED TO CHECKOUT"
                  })]
                }), /* @__PURE__ */ jsx("style", {
                  children: customCss
                })]
              })
            })]
          })
        })
      })]
    })
  });
});
const route16 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: app_general_style,
  loader: loader$7
}, Symbol.toStringTag, { value: "Module" }));
const loader$6 = async ({
  request
}) => {
  const {
    session
  } = await authenticate.admin(request);
  const shop = session.shop;
  const cartLoyalty = await prisma.cartLoyalty.findUnique({
    where: {
      shop
    }
  });
  return data({
    cartLoyalty
  });
};
const action$5 = async ({
  request
}) => {
  var _a2, _b, _c, _d, _e;
  const {
    session,
    admin
  } = await authenticate.admin(request);
  const shop = session.shop;
  const formData = await request.formData();
  const settings = {
    enabled: formData.get("enabled") === "true",
    earnRate: parseFloat(formData.get("earnRate")) || 0.01,
    minOrderAmount: parseFloat(formData.get("minOrderAmount")) || 0,
    maxEarnPoints: parseInt(formData.get("maxEarnPoints")) || 1e3,
    redeemRate: parseFloat(formData.get("redeemRate")) || 0.01,
    minRedeemPoints: parseInt(formData.get("minRedeemPoints")) || 100,
    maxRedeemPoints: parseInt(formData.get("maxRedeemPoints")) || 1e3,
    showInCart: formData.get("showInCart") === "true",
    showInDrawer: formData.get("showInDrawer") === "true",
    position: formData.get("position") || "bottom",
    primaryColor: formData.get("primaryColor") || "#6366F1",
    secondaryColor: formData.get("secondaryColor") || "#10B981",
    borderRadius: parseInt(formData.get("borderRadius")) || 8,
    customCss: formData.get("customCss") || "",
    autoApply: formData.get("autoApply") === "true",
    showIcon: formData.get("showIcon") === "true",
    iconStyle: formData.get("iconStyle") || "gift",
    earnMessage: formData.get("earnMessage") || "Earn {points} points",
    redeemMessage: formData.get("redeemMessage") || "Redeem {points} points for ${discount}",
    successMessage: formData.get("successMessage") || "Points applied successfully!",
    excludeProducts: formData.get("excludeProducts") || "[]",
    excludeCollections: formData.get("excludeCollections") || "[]"
  };
  try {
    let storefrontToken = null;
    try {
      const tokensResp = await admin.graphql(`#graphql
        query {
          storefrontAccessTokens(first: 5) { edges { node { accessToken title } } }
        }
      `);
      const tokensData = await tokensResp.json();
      const edges = ((_b = (_a2 = tokensData == null ? void 0 : tokensData.data) == null ? void 0 : _a2.storefrontAccessTokens) == null ? void 0 : _b.edges) || [];
      if (edges.length > 0) {
        storefrontToken = edges[0].node.accessToken;
      } else {
        const createResp = await admin.graphql(`#graphql
          mutation($title: String!) {
            storefrontAccessTokenCreate(input: { title: $title }) {
              storefrontAccessToken { accessToken }
              userErrors { message }
            }
          }
        `, {
          variables: {
            title: "Love Loyalty Cart"
          }
        });
        const createData = await createResp.json();
        storefrontToken = ((_e = (_d = (_c = createData == null ? void 0 : createData.data) == null ? void 0 : _c.storefrontAccessTokenCreate) == null ? void 0 : _d.storefrontAccessToken) == null ? void 0 : _e.accessToken) || null;
      }
    } catch (e) {
      storefrontToken = null;
    }
    await prisma.cartLoyalty.upsert({
      where: {
        shop
      },
      update: {
        ...settings,
        storefrontToken
      },
      create: {
        shop,
        ...settings,
        storefrontToken
      }
    });
    await prisma.settings.upsert({
      where: {
        shop
      },
      update: {
        redeemInCart: settings.enabled
      },
      create: {
        shop,
        redeemInCart: settings.enabled
      }
    });
    if (storefrontToken) {
      const shopResponse = await admin.graphql(`#graphql
        query {
          shop {
            id
          }
        }`);
      const shopData = await shopResponse.json();
      const shopId = shopData.data.shop.id;
      await admin.graphql(`#graphql
        mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
          metafieldsSet(metafields: $metafields) {
            metafields { id }
            userErrors { field message }
          }
        }
      `, {
        variables: {
          metafields: [{
            ownerId: shopId,
            namespace: "loyalty",
            key: "storefront_token",
            type: "single_line_text_field",
            value: storefrontToken
          }]
        }
      });
    }
    const extensionSettings = {
      enabled: settings.enabled,
      primaryColor: settings.primaryColor,
      secondaryColor: settings.secondaryColor,
      borderRadius: settings.borderRadius,
      customCss: settings.customCss,
      showIcon: settings.showIcon,
      iconStyle: settings.iconStyle
    };
    return data({
      success: true,
      settings
    });
  } catch (error) {
    return data({
      error: "Failed to save settings"
    }, {
      status: 500
    });
  }
};
function hsbToHex(hsb) {
  return rgbToHex(hsbToRgb(hsb));
}
function hexToHsbSafe(hex) {
  try {
    return rgbToHsb(hexToRgb(hex));
  } catch (e) {
    return {
      hue: 0,
      saturation: 0,
      brightness: 0
    };
  }
}
function ColorSetting({
  label: label2,
  color,
  onChange
}) {
  const [popoverActive, setPopoverActive] = useState(false);
  const [hexValue, setHexValue] = useState(hsbToHex(color));
  useEffect(() => {
    setHexValue(hsbToHex(color));
  }, [color]);
  const togglePopoverActive = useCallback(() => setPopoverActive((active) => !active), []);
  const handleHexChange = useCallback((newValue) => {
    setHexValue(newValue);
    if (/^#[0-9A-F]{6}$/i.test(newValue)) {
      onChange(hexToHsbSafe(newValue));
    }
  }, [onChange]);
  const activator = /* @__PURE__ */ jsx("div", {
    onClick: togglePopoverActive,
    style: {
      width: "40px",
      height: "40px",
      borderRadius: "8px",
      backgroundColor: hsbToHex(color),
      border: "1px solid #e1e3e5",
      cursor: "pointer",
      flexShrink: 0
    }
  });
  return /* @__PURE__ */ jsxs(BlockStack, {
    gap: "200",
    children: [/* @__PURE__ */ jsx(Text, {
      as: "p",
      variant: "bodyMd",
      children: label2
    }), /* @__PURE__ */ jsxs(InlineStack, {
      gap: "300",
      align: "start",
      blockAlign: "center",
      children: [/* @__PURE__ */ jsx(Popover, {
        active: popoverActive,
        activator,
        onClose: togglePopoverActive,
        children: /* @__PURE__ */ jsx(Box, {
          padding: "400",
          children: /* @__PURE__ */ jsx(ColorPicker, {
            onChange,
            color
          })
        })
      }), /* @__PURE__ */ jsx("div", {
        style: {
          flexGrow: 1
        },
        children: /* @__PURE__ */ jsx(TextField, {
          label: "",
          labelHidden: true,
          value: hexValue,
          onChange: handleHexChange,
          autoComplete: "off"
        })
      })]
    })]
  });
}
const app_cart_loyalty = UNSAFE_withComponentProps(function CartLoyalty() {
  const {
    cartLoyalty
  } = useLoaderData();
  const submit = useSubmit();
  useNavigate();
  const [enabled, setEnabled] = useState((cartLoyalty == null ? void 0 : cartLoyalty.enabled) ?? false);
  const [earnRate, setEarnRate] = useState((cartLoyalty == null ? void 0 : cartLoyalty.earnRate.toString()) ?? "0.01");
  const [minOrderAmount, setMinOrderAmount] = useState((cartLoyalty == null ? void 0 : cartLoyalty.minOrderAmount.toString()) ?? "0");
  const [maxEarnPoints, setMaxEarnPoints] = useState((cartLoyalty == null ? void 0 : cartLoyalty.maxEarnPoints.toString()) ?? "1000");
  const [redeemRate, setRedeemRate] = useState((cartLoyalty == null ? void 0 : cartLoyalty.redeemRate.toString()) ?? "0.01");
  const [minRedeemPoints, setMinRedeemPoints] = useState((cartLoyalty == null ? void 0 : cartLoyalty.minRedeemPoints.toString()) ?? "100");
  const [maxRedeemPoints, setMaxRedeemPoints] = useState((cartLoyalty == null ? void 0 : cartLoyalty.maxRedeemPoints.toString()) ?? "1000");
  const [showInCart, setShowInCart] = useState((cartLoyalty == null ? void 0 : cartLoyalty.showInCart) ?? true);
  const [showInDrawer, setShowInDrawer] = useState((cartLoyalty == null ? void 0 : cartLoyalty.showInDrawer) ?? true);
  const [position, setPosition] = useState((cartLoyalty == null ? void 0 : cartLoyalty.position) ?? "bottom");
  const [primaryColor, setPrimaryColor] = useState(hexToHsbSafe((cartLoyalty == null ? void 0 : cartLoyalty.primaryColor) ?? "#6366F1"));
  const [secondaryColor, setSecondaryColor] = useState(hexToHsbSafe((cartLoyalty == null ? void 0 : cartLoyalty.secondaryColor) ?? "#10B981"));
  const [borderRadius, setBorderRadius] = useState((cartLoyalty == null ? void 0 : cartLoyalty.borderRadius.toString()) ?? "8");
  const [customCss, setCustomCss] = useState((cartLoyalty == null ? void 0 : cartLoyalty.customCss) ?? "");
  const [autoApply, setAutoApply] = useState((cartLoyalty == null ? void 0 : cartLoyalty.autoApply) ?? false);
  const [showIcon, setShowIcon] = useState((cartLoyalty == null ? void 0 : cartLoyalty.showIcon) ?? true);
  const [iconStyle, setIconStyle] = useState((cartLoyalty == null ? void 0 : cartLoyalty.iconStyle) ?? "gift");
  const [earnMessage, setEarnMessage] = useState((cartLoyalty == null ? void 0 : cartLoyalty.earnMessage) ?? "Earn {points} points");
  const [redeemMessage, setRedeemMessage] = useState((cartLoyalty == null ? void 0 : cartLoyalty.redeemMessage) ?? "Redeem {points} points for ${discount}");
  const [successMessage, setSuccessMessage] = useState((cartLoyalty == null ? void 0 : cartLoyalty.successMessage) ?? "Points applied successfully!");
  const [excludeProducts, setExcludeProducts] = useState((cartLoyalty == null ? void 0 : cartLoyalty.excludeProducts) ?? "[]");
  const [excludeCollections, setExcludeCollections] = useState((cartLoyalty == null ? void 0 : cartLoyalty.excludeCollections) ?? "[]");
  const handleSave = () => {
    const formData = new FormData();
    formData.set("enabled", enabled.toString());
    formData.set("earnRate", earnRate);
    formData.set("minOrderAmount", minOrderAmount);
    formData.set("maxEarnPoints", maxEarnPoints);
    formData.set("redeemRate", redeemRate);
    formData.set("minRedeemPoints", minRedeemPoints);
    formData.set("maxRedeemPoints", maxRedeemPoints);
    formData.set("showInCart", showInCart.toString());
    formData.set("showInDrawer", showInDrawer.toString());
    formData.set("position", position);
    formData.set("primaryColor", hsbToHex(primaryColor));
    formData.set("secondaryColor", hsbToHex(secondaryColor));
    formData.set("borderRadius", borderRadius);
    formData.set("customCss", customCss);
    formData.set("autoApply", autoApply.toString());
    formData.set("showIcon", showIcon.toString());
    formData.set("iconStyle", iconStyle);
    formData.set("earnMessage", earnMessage);
    formData.set("redeemMessage", redeemMessage);
    formData.set("successMessage", successMessage);
    formData.set("excludeProducts", excludeProducts);
    formData.set("excludeCollections", excludeCollections);
    submit(formData, {
      method: "POST"
    });
  };
  const cartPreviewStyle = {
    backgroundColor: "#ffffff",
    borderRadius: "8px",
    padding: "24px",
    boxShadow: "0 0 20px rgba(0,0,0,0.05)",
    width: "380px",
    fontFamily: '"Assistant", sans-serif',
    color: "#121212"
  };
  const widgetStyle = {
    backgroundColor: hsbToHex(primaryColor),
    color: "#ffffff",
    padding: "12px 16px",
    borderRadius: `${borderRadius}px`,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px"
  };
  const widgetBtnStyle = {
    backgroundColor: hsbToHex(secondaryColor),
    color: "#ffffff",
    borderRadius: `${borderRadius}px`,
    padding: "8px 16px",
    border: "none",
    cursor: "pointer",
    fontWeight: "500",
    fontSize: "14px"
  };
  return /* @__PURE__ */ jsx(Page, {
    backAction: {
      content: "Customize storefront",
      url: "/app/customize_storefront"
    },
    title: "Cart: Earn and redeem points",
    primaryAction: {
      content: "Save",
      onAction: handleSave
    },
    children: /* @__PURE__ */ jsxs(Layout, {
      children: [/* @__PURE__ */ jsx(Layout.Section, {
        variant: "oneThird",
        children: /* @__PURE__ */ jsx(Card, {
          children: /* @__PURE__ */ jsxs(BlockStack, {
            gap: "500",
            children: [/* @__PURE__ */ jsx(Text, {
              as: "h2",
              variant: "headingMd",
              children: "Status"
            }), /* @__PURE__ */ jsxs(InlineStack, {
              align: "space-between",
              blockAlign: "center",
              children: [/* @__PURE__ */ jsx(Text, {
                as: "p",
                variant: "bodyMd",
                children: "Enable cart loyalty"
              }), /* @__PURE__ */ jsx(Button, {
                variant: enabled ? "primary" : "secondary",
                onClick: () => setEnabled(!enabled),
                children: enabled ? "Active" : "Inactive"
              })]
            }), /* @__PURE__ */ jsx(Text, {
              as: "h2",
              variant: "headingMd",
              children: "Points Earning Rules"
            }), /* @__PURE__ */ jsx(TextField, {
              label: "Points per $1 spent",
              type: "number",
              value: earnRate,
              onChange: setEarnRate,
              step: 0.01,
              min: "0",
              autoComplete: "off",
              helpText: "How many points customers earn per dollar spent"
            }), /* @__PURE__ */ jsx(TextField, {
              label: "Minimum order amount ($)",
              type: "number",
              value: minOrderAmount,
              onChange: setMinOrderAmount,
              step: 0.01,
              min: "0",
              autoComplete: "off",
              helpText: "Minimum order amount to earn points"
            }), /* @__PURE__ */ jsx(TextField, {
              label: "Maximum points per order",
              type: "number",
              value: maxEarnPoints,
              onChange: setMaxEarnPoints,
              min: "1",
              autoComplete: "off",
              helpText: "Maximum points that can be earned in a single order"
            }), /* @__PURE__ */ jsx(Text, {
              as: "h2",
              variant: "headingMd",
              children: "Points Redeeming Rules"
            }), /* @__PURE__ */ jsx(TextField, {
              label: "Redemption rate ($ per point)",
              type: "number",
              value: redeemRate,
              onChange: setRedeemRate,
              step: 1e-3,
              min: "0.001",
              autoComplete: "off",
              helpText: "How much discount each point is worth"
            }), /* @__PURE__ */ jsx(TextField, {
              label: "Minimum points to redeem",
              type: "number",
              value: minRedeemPoints,
              onChange: setMinRedeemPoints,
              min: "1",
              autoComplete: "off",
              helpText: "Minimum points required for redemption"
            }), /* @__PURE__ */ jsx(TextField, {
              label: "Maximum points per redemption",
              type: "number",
              value: maxRedeemPoints,
              onChange: setMaxRedeemPoints,
              min: "1",
              autoComplete: "off",
              helpText: "Maximum points that can be redeemed at once"
            }), /* @__PURE__ */ jsx(Text, {
              as: "h2",
              variant: "headingMd",
              children: "Display Options"
            }), /* @__PURE__ */ jsx(Checkbox, {
              label: "Show in cart page",
              checked: showInCart,
              onChange: setShowInCart
            }), /* @__PURE__ */ jsx(Checkbox, {
              label: "Show in cart drawer",
              checked: showInDrawer,
              onChange: setShowInDrawer
            }), /* @__PURE__ */ jsx(Select, {
              label: "Position",
              options: [{
                label: "Top",
                value: "top"
              }, {
                label: "Bottom",
                value: "bottom"
              }, {
                label: "Custom",
                value: "custom"
              }],
              value: position,
              onChange: setPosition
            }), /* @__PURE__ */ jsx(Text, {
              as: "h2",
              variant: "headingMd",
              children: "Styling"
            }), /* @__PURE__ */ jsx(ColorSetting, {
              label: "Primary color",
              color: primaryColor,
              onChange: setPrimaryColor
            }), /* @__PURE__ */ jsx(ColorSetting, {
              label: "Secondary color",
              color: secondaryColor,
              onChange: setSecondaryColor
            }), /* @__PURE__ */ jsx(TextField, {
              label: "Border radius (px)",
              type: "number",
              value: borderRadius,
              onChange: setBorderRadius,
              min: "0",
              max: "50",
              autoComplete: "off"
            }), /* @__PURE__ */ jsx(Checkbox, {
              label: "Show icon",
              checked: showIcon,
              onChange: setShowIcon
            }), showIcon && /* @__PURE__ */ jsx(Select, {
              label: "Icon style",
              options: [{
                label: "Gift",
                value: "gift"
              }, {
                label: "Star",
                value: "star"
              }, {
                label: "Custom",
                value: "custom"
              }],
              value: iconStyle,
              onChange: setIconStyle
            }), /* @__PURE__ */ jsx(Text, {
              as: "h2",
              variant: "headingMd",
              children: "Messages"
            }), /* @__PURE__ */ jsx(TextField, {
              label: "Earn message",
              value: earnMessage,
              onChange: setEarnMessage,
              helpText: "Use {points} placeholder for points amount",
              autoComplete: "off"
            }), /* @__PURE__ */ jsx(TextField, {
              label: "Redeem message",
              value: redeemMessage,
              onChange: setRedeemMessage,
              helpText: "Use {points} and {discount} placeholders",
              autoComplete: "off"
            }), /* @__PURE__ */ jsx(TextField, {
              label: "Success message",
              value: successMessage,
              onChange: setSuccessMessage,
              autoComplete: "off"
            }), /* @__PURE__ */ jsx(Text, {
              as: "h2",
              variant: "headingMd",
              children: "Advanced"
            }), /* @__PURE__ */ jsx(Checkbox, {
              label: "Auto-apply points at checkout",
              checked: autoApply,
              onChange: setAutoApply
            }), /* @__PURE__ */ jsx(TextField, {
              label: "Exclude products (IDs)",
              value: excludeProducts,
              onChange: setExcludeProducts,
              helpText: "JSON array of product IDs to exclude",
              multiline: 2,
              autoComplete: "off"
            }), /* @__PURE__ */ jsx(TextField, {
              label: "Exclude collections (IDs)",
              value: excludeCollections,
              onChange: setExcludeCollections,
              helpText: "JSON array of collection IDs to exclude",
              multiline: 2,
              autoComplete: "off"
            }), /* @__PURE__ */ jsx(Text, {
              as: "h2",
              variant: "headingMd",
              children: "Custom CSS"
            }), /* @__PURE__ */ jsx(TextField, {
              label: "Custom CSS",
              value: customCss,
              onChange: setCustomCss,
              multiline: 6,
              autoComplete: "off",
              helpText: "Add custom CSS to style the loyalty widget"
            })]
          })
        })
      }), /* @__PURE__ */ jsx(Layout.Section, {
        children: /* @__PURE__ */ jsx(Card, {
          children: /* @__PURE__ */ jsxs(BlockStack, {
            gap: "400",
            children: [/* @__PURE__ */ jsx(Text, {
              as: "h2",
              variant: "headingMd",
              children: "Preview"
            }), !enabled && /* @__PURE__ */ jsx(Banner, {
              tone: "warning",
              children: /* @__PURE__ */ jsx("p", {
                children: "Cart loyalty is currently disabled. Enable it to see the preview."
              })
            }), /* @__PURE__ */ jsx(Box, {
              background: "bg-surface-secondary",
              minHeight: "600px",
              padding: "600",
              children: /* @__PURE__ */ jsxs("div", {
                style: {
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "100%"
                },
                children: [/* @__PURE__ */ jsxs("div", {
                  style: cartPreviewStyle,
                  children: [/* @__PURE__ */ jsxs("div", {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      marginBottom: "32px",
                      gap: "8px"
                    },
                    children: [/* @__PURE__ */ jsx("span", {
                      style: {
                        fontSize: "14px",
                        letterSpacing: "2px",
                        fontWeight: "600"
                      },
                      children: "CART"
                    }), /* @__PURE__ */ jsx("div", {
                      style: {
                        background: "#9fa0a3",
                        color: "white",
                        borderRadius: "50%",
                        width: "18px",
                        height: "18px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "10px"
                      },
                      children: "3"
                    })]
                  }), /* @__PURE__ */ jsxs("div", {
                    style: {
                      display: "flex",
                      gap: "16px",
                      marginBottom: "40px",
                      position: "relative"
                    },
                    children: [/* @__PURE__ */ jsx("div", {
                      style: {
                        width: "80px",
                        height: "80px",
                        background: "#f4f4f4",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      },
                      children: /* @__PURE__ */ jsx("img", {
                        src: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/bouquet.png?v=1731654321",
                        alt: "Product",
                        style: {
                          maxWidth: "100%",
                          maxHeight: "100%"
                        },
                        onError: (e) => {
                          e.currentTarget.style.display = "none";
                          e.currentTarget.parentElement.innerText = "🌷";
                        }
                      })
                    }), /* @__PURE__ */ jsxs("div", {
                      style: {
                        flexGrow: 1
                      },
                      children: [/* @__PURE__ */ jsxs("div", {
                        style: {
                          display: "flex",
                          justifyContent: "space-between",
                          marginBottom: "8px"
                        },
                        children: [/* @__PURE__ */ jsx("span", {
                          style: {
                            fontSize: "12px",
                            letterSpacing: "1px",
                            fontWeight: "600"
                          },
                          children: "DATE BOUQUET"
                        }), /* @__PURE__ */ jsx("div", {
                          style: {
                            cursor: "pointer"
                          },
                          children: /* @__PURE__ */ jsx(Icon, {
                            source: XIcon,
                            tone: "base"
                          })
                        })]
                      }), /* @__PURE__ */ jsxs("div", {
                        style: {
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "end"
                        },
                        children: [/* @__PURE__ */ jsxs("div", {
                          style: {
                            display: "flex",
                            border: "1px solid #e1e3e5",
                            padding: "4px"
                          },
                          children: [/* @__PURE__ */ jsx("div", {
                            style: {
                              padding: "0 8px",
                              cursor: "pointer"
                            },
                            children: "—"
                          }), /* @__PURE__ */ jsx("div", {
                            style: {
                              padding: "0 8px"
                            },
                            children: "1"
                          }), /* @__PURE__ */ jsx("div", {
                            style: {
                              padding: "0 8px",
                              cursor: "pointer"
                            },
                            children: "+"
                          })]
                        }), /* @__PURE__ */ jsx("span", {
                          style: {
                            color: "#8a8a8a",
                            fontWeight: "500"
                          },
                          children: "$ 50.00"
                        })]
                      })]
                    })]
                  }), /* @__PURE__ */ jsx(Divider, {}), /* @__PURE__ */ jsx("div", {
                    style: {
                      height: "32px"
                    }
                  }), enabled && /* @__PURE__ */ jsxs("div", {
                    style: widgetStyle,
                    className: "loyalty-widget",
                    children: [/* @__PURE__ */ jsxs("div", {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "12px"
                      },
                      children: [showIcon && /* @__PURE__ */ jsxs("div", {
                        style: {
                          background: hsbToHex(secondaryColor),
                          padding: "6px",
                          borderRadius: "6px",
                          display: "flex"
                        },
                        children: [iconStyle === "gift" && /* @__PURE__ */ jsx(Icon, {
                          source: GiftCardIcon,
                          tone: "base"
                        }), iconStyle === "star" && /* @__PURE__ */ jsx(Icon, {
                          source: StarIcon,
                          tone: "base"
                        })]
                      }), /* @__PURE__ */ jsx(Text, {
                        as: "span",
                        variant: "bodyMd",
                        children: earnMessage.replace("{points}", Math.floor(50 * parseFloat(earnRate)).toString())
                      })]
                    }), /* @__PURE__ */ jsx("button", {
                      style: widgetBtnStyle,
                      children: "Redeem Points"
                    })]
                  }), /* @__PURE__ */ jsxs("div", {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      marginBottom: "4px"
                    },
                    children: [/* @__PURE__ */ jsx("span", {
                      style: {
                        fontSize: "14px",
                        letterSpacing: "1px"
                      },
                      children: "TOTAL"
                    }), /* @__PURE__ */ jsx("span", {
                      style: {
                        fontSize: "16px",
                        fontWeight: "600"
                      },
                      children: "$ 50.00"
                    })]
                  }), /* @__PURE__ */ jsx("div", {
                    style: {
                      textAlign: "right",
                      fontSize: "10px",
                      color: "#8a8a8a",
                      marginBottom: "24px"
                    },
                    children: "incl. 5% VAT"
                  }), /* @__PURE__ */ jsx("button", {
                    style: {
                      width: "100%",
                      background: "black",
                      color: "white",
                      padding: "16px",
                      border: "none",
                      fontSize: "11px",
                      letterSpacing: "2px",
                      fontWeight: "600",
                      cursor: "pointer"
                    },
                    children: "PROCEED TO CHECKOUT"
                  })]
                }), /* @__PURE__ */ jsx("style", {
                  children: customCss
                })]
              })
            })]
          })
        })
      })]
    })
  });
});
const route17 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$5,
  default: app_cart_loyalty,
  loader: loader$6
}, Symbol.toStringTag, { value: "Module" }));
async function loader$5({
  request,
  params
}) {
  const {
    admin
  } = await authenticate.admin(request);
  const {
    id
  } = params;
  if (id === "new") {
    return data({
      tier: null
    });
  }
  const tier = await prisma.vipTier.findUnique({
    where: {
      id
    },
    include: {
      benefits: true
    }
  });
  if (!tier) {
    return redirect("/app/vip_tier");
  }
  return data({
    tier
  });
}
async function action$4({
  request,
  params
}) {
  const {
    session
  } = await authenticate.admin(request);
  const {
    shop
  } = session;
  const {
    id
  } = params;
  const formData = await request.formData();
  const name = formData.get("name");
  const description = formData.get("description");
  const entryPoints = parseInt(formData.get("entryPoints"), 10);
  const icon = formData.get("icon");
  const defaultIcon = formData.get("defaultIcon");
  const benefitsString = formData.get("benefits");
  const benefits = JSON.parse(benefitsString);
  if (id === "new") {
    await prisma.vipTier.create({
      data: {
        shop,
        name,
        description,
        entryPoints,
        icon,
        defaultIcon,
        benefits: {
          create: benefits.map((b) => ({
            type: b.type,
            value: JSON.stringify(b.value)
          }))
        }
      }
    });
    return redirect("/app/vip_tier");
  } else {
    await prisma.$transaction([prisma.vipBenefit.deleteMany({
      where: {
        tierId: id
      }
    }), prisma.vipTier.update({
      where: {
        id
      },
      data: {
        name,
        description,
        entryPoints,
        icon,
        defaultIcon,
        benefits: {
          create: benefits.map((b) => ({
            type: b.type,
            value: JSON.stringify(b.value)
          }))
        }
      }
    })]);
    return redirect("/app/vip_tier");
  }
}
const TierIcon = ({
  type
}) => {
  switch (type) {
    case "bronze":
      return /* @__PURE__ */ jsxs("svg", {
        width: "60",
        height: "60",
        viewBox: "0 0 80 80",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        children: [/* @__PURE__ */ jsx("path", {
          d: "M38.5396 69.531L31.5687 72.9128C30.7921 73.2911 29.8993 73.3544 29.0771 73.0894C28.255 72.8244 27.5672 72.2516 27.1578 71.491L23.5214 64.6874C23.2819 64.2411 22.944 63.8554 22.5332 63.5592C22.1224 63.2631 21.6495 63.0644 21.1505 62.9783L13.5141 61.651C12.6641 61.5078 11.9035 61.0386 11.3941 60.3432C10.8848 59.6477 10.6669 58.781 10.7868 57.9274L11.8778 50.3055C11.9479 49.806 11.9024 49.2971 11.7448 48.8179C11.5872 48.3388 11.3216 47.9022 10.9687 47.5419L5.57957 42.0074C4.97768 41.3924 4.64063 40.5661 4.64062 39.7055C4.64062 38.845 4.97768 38.0187 5.57957 37.4037L10.9723 31.8692C11.3242 31.5084 11.5886 31.0715 11.7449 30.5923C11.9013 30.1132 11.9455 29.6045 11.8741 29.1055L10.7868 21.4801C10.6669 20.6265 10.8848 19.7597 11.3941 19.0643C11.9035 18.3689 12.6641 17.8996 13.5141 17.7565L21.1541 16.4292C21.6531 16.343 22.126 16.1444 22.5368 15.8482C22.9476 15.5521 23.2856 15.1663 23.525 14.7201L27.1614 7.92009C27.5702 7.15977 28.2571 6.5869 29.0784 6.32125C29.8998 6.05559 30.792 6.11772 31.5687 6.49464L38.5396 9.87646C39.4596 10.3237 40.5396 10.3237 41.4632 9.87646L48.4341 6.49464C49.2107 6.11633 50.1035 6.05306 50.9256 6.31808C51.7478 6.58309 52.4356 7.15585 52.845 7.91646L56.4814 14.7201C56.7209 15.1663 57.0588 15.5521 57.4696 15.8482C57.8804 16.1444 58.3533 16.343 58.8523 16.4292L66.4887 17.7565C67.3387 17.8996 68.0993 18.3689 68.6087 19.0643C69.118 19.7597 69.3359 20.6265 69.2159 21.4801L68.125 29.1019C68.0549 29.6014 68.1004 30.1104 68.258 30.5895C68.4156 31.0687 68.6811 31.5052 69.0341 31.8655L74.4232 37.4001C75.0251 38.0151 75.3622 38.8414 75.3622 39.7019C75.3622 40.5624 75.0251 41.3887 74.4232 42.0037L69.0305 47.5383C68.6786 47.8991 68.4142 48.336 68.2579 48.8151C68.1015 49.2943 68.0573 49.803 68.1287 50.3019L69.2159 57.9237C69.3359 58.7774 69.118 59.6441 68.6087 60.3395C68.0993 61.035 67.3387 61.5042 66.4887 61.6474L58.8523 62.9783C58.3533 63.0644 57.8804 63.2631 57.4696 63.5592C57.0588 63.8554 56.7209 64.2411 56.4814 64.6874L52.845 71.4874C52.4356 71.4868 52.0284 71.5654 51.6434 71.7196C51.2584 71.8739 50.9084 72.1009 50.6133 72.3875C50.3181 72.6742 50.0842 73.0148 49.9248 73.3897C49.7654 73.7646 49.6836 74.1664 49.6836 74.5721V78.0818C49.6836 79.7836 48.3005 81.1666 46.5987 81.1666H27.1578L23.5214 64.6874Z",
          fill: "#F0F0F0"
        }), /* @__PURE__ */ jsx("path", {
          d: "M40 64.5199C26.1927 64.5199 15 53.4072 15 39.7054C15 25.9963 26.1927 14.8872 40 14.8872C53.8073 14.8872 65 25.9999 65 39.7054C65 53.4072 53.8073 64.5199 40 64.5199ZM40 61.2108C51.9636 61.2108 61.6655 51.5818 61.6655 39.7054C61.6655 27.8254 51.9673 18.1963 40 18.1963C28.0364 18.1963 18.3345 27.8254 18.3345 39.7054C18.3345 51.5818 28.0327 61.2108 40 61.2108Z",
          fill: "#F19640"
        }), /* @__PURE__ */ jsx("path", {
          d: "M28.1271 29.9633L32.8108 35.8833C32.8734 35.9628 32.9532 36.027 33.0442 36.0711C33.1352 36.1153 33.2351 36.1382 33.3362 36.1382C33.4374 36.1382 33.5372 36.1153 33.6282 36.0711C33.7192 36.027 33.7991 35.9628 33.8617 35.8833L39.4762 28.7851C39.5389 28.7057 39.6187 28.6415 39.7097 28.5974C39.8007 28.5532 39.9005 28.5303 40.0017 28.5303C40.1028 28.5303 40.2027 28.5532 40.2937 28.5974C40.3847 28.6415 40.4645 28.7057 40.5271 28.7851L46.1381 35.8833C46.2007 35.9621 46.2803 36.0257 46.371 36.0695C46.4617 36.1132 46.561 36.1359 46.6617 36.1359C46.7624 36.1359 46.8617 36.1132 46.9524 36.0695C47.043 36.0257 47.1227 35.9621 47.1853 35.8833L51.8799 29.9633C51.9705 29.8516 52.0948 29.7721 52.2342 29.7365C52.3736 29.701 52.5208 29.7113 52.6538 29.766C52.7869 29.8207 52.8988 29.9169 52.9729 30.0402C53.0471 30.1635 53.0795 30.3074 53.0653 30.4506L51.1162 47.0688H28.8908L26.9381 30.4506C26.9212 30.3063 26.9523 30.1605 27.0266 30.0356C27.1009 29.9107 27.2141 29.8138 27.349 29.7597C27.4836 29.7051 27.6323 29.6957 27.7727 29.7331C27.9131 29.7705 28.0375 29.8526 28.1271 29.967V29.9633Z",
          fill: "#FFD79A"
        }), /* @__PURE__ */ jsx("path", {
          d: "M29.9488 49.1782H50.0506C50.1894 49.1778 50.3269 49.2047 50.4553 49.2575C50.5837 49.3102 50.7003 49.3878 50.7987 49.4858C50.897 49.5838 50.975 49.7002 51.0282 49.8284C51.0814 49.9566 51.1088 50.094 51.1088 50.2328V51.4328C51.1088 52.0146 50.6361 52.4873 50.0506 52.4873H29.9488C29.81 52.4878 29.6725 52.4609 29.5441 52.4081C29.4158 52.3553 29.2991 52.2777 29.2008 52.1797C29.1025 52.0818 29.0245 51.9654 28.9712 51.8372C28.918 51.709 28.8906 51.5716 28.8906 51.4328V50.2328C28.8906 49.651 29.3634 49.1782 29.9488 49.1782Z",
          fill: "#FFCE82"
        })]
      });
    case "silver":
      return /* @__PURE__ */ jsxs("svg", {
        width: "60",
        height: "60",
        viewBox: "0 0 80 80",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        children: [/* @__PURE__ */ jsx("path", {
          d: "M38.5396 69.531L31.5687 72.9128C30.7921 73.2911 29.8993 73.3544 29.0771 73.0894C28.255 72.8244 27.5672 72.2516 27.1578 71.491L23.5214 64.6874C23.2819 64.2411 22.944 63.8554 22.5332 63.5592C22.1224 63.2631 21.6495 63.0644 21.1505 62.9783L13.5141 61.651C12.6641 61.5078 11.9035 61.0386 11.3941 60.3432C10.8848 59.6477 10.6669 58.781 10.7868 57.9274L11.8778 50.3055C11.9479 49.806 11.9024 49.2971 11.7448 48.8179C11.5872 48.3388 11.3216 47.9022 10.9687 47.5419L5.57957 42.0074C4.97768 41.3924 4.64063 40.5661 4.64062 39.7055C4.64062 38.845 4.97768 38.0187 5.57957 37.4037L10.9723 31.8692C11.3242 31.5084 11.5886 31.0715 11.7449 30.5923C11.9013 30.1132 11.9455 29.6045 11.8741 29.1055L10.7868 21.4801C10.6669 20.6265 10.8848 19.7597 11.3941 19.0643C11.9035 18.3689 12.6641 17.8996 13.5141 17.7565L21.1541 16.4292C21.6531 16.343 22.126 16.1444 22.5368 15.8482C22.9476 15.5521 23.2856 15.1663 23.525 14.7201L27.1614 7.92009C27.5702 7.15977 28.2571 6.5869 29.0784 6.32125C29.8998 6.05559 30.792 6.11772 31.5687 6.49464L38.5396 9.87646C39.4596 10.3237 40.5396 10.3237 41.4632 9.87646L48.4341 6.49464C49.2107 6.11633 50.1035 6.05306 50.9256 6.31808C51.7478 6.58309 52.4356 7.15585 52.845 7.91646L56.4814 14.7201C56.7209 15.1663 57.0588 15.5521 57.4696 15.8482C57.8804 16.1444 58.3533 16.343 58.8523 16.4292L66.4887 17.7565C67.3387 17.8996 68.0993 18.3689 68.6087 19.0643C69.118 19.7597 69.3359 20.6265 69.2159 21.4801L68.125 29.1019C68.0549 29.6014 68.1004 30.1104 68.258 30.5895C68.4156 31.0687 68.6811 31.5052 69.0341 31.8655L74.4232 37.4001C75.0251 38.0151 75.3622 38.8414 75.3622 39.7019C75.3622 40.5624 75.0251 41.3887 74.4232 42.0037L69.0305 47.5383C68.6786 47.8991 68.4142 48.336 68.2579 48.8151C68.1015 49.2943 68.0573 49.803 68.1287 50.3019L69.2159 57.9237C69.3359 58.7774 69.118 59.6441 68.6087 60.3395C68.0993 61.035 67.3387 61.5042 66.4887 61.6474L58.8523 62.9783C58.3533 63.0644 57.8804 63.2631 57.4696 63.5592C57.0588 63.8554 56.7209 64.2411 56.4814 64.6874L52.845 71.4874C52.4356 71.4868 52.0284 71.5654 51.6434 71.7196C51.2584 71.8739 50.9084 72.1009 50.6133 72.3875C50.3181 72.6742 50.0842 73.0148 49.9248 73.3897C49.7654 73.7646 49.6836 74.1664 49.6836 74.5721V78.0818C49.6836 79.7836 48.3005 81.1666 46.5987 81.1666H27.1578L23.5214 64.6874Z",
          fill: "#F0F0F0"
        }), /* @__PURE__ */ jsx("path", {
          d: "M40 64.5199C26.1927 64.5199 15 53.4072 15 39.7054C15 25.9963 26.1927 14.8872 40 14.8872C53.8073 14.8872 65 25.9999 65 39.7054C65 53.4072 53.8073 64.5199 40 64.5199ZM40 61.2108C51.9636 61.2108 61.6655 51.5818 61.6655 39.7054C61.6655 27.8254 51.9673 18.1963 40 18.1963C28.0364 18.1963 18.3345 27.8254 18.3345 39.7054C18.3345 51.5818 28.0327 61.2108 40 61.2108Z",
          fill: "#C7C5C5"
        }), /* @__PURE__ */ jsx("path", {
          d: "M28.1271 29.9633L32.8108 35.8833C32.8734 35.9628 32.9532 36.027 33.0442 36.0711C33.1352 36.1153 33.2351 36.1382 33.3362 36.1382C33.4374 36.1382 33.5372 36.1153 33.6282 36.0711C33.7192 36.027 33.7991 35.9628 33.8617 35.8833L39.4762 28.7851C39.5389 28.7057 39.6187 28.6415 39.7097 28.5974C39.8007 28.5532 39.9005 28.5303 40.0017 28.5303C40.1028 28.5303 40.2027 28.5532 40.2937 28.5974C40.3847 28.6415 40.4645 28.7057 40.5271 28.7851L46.1381 35.8833C46.2007 35.9621 46.2803 36.0257 46.371 36.0695C46.4617 36.1132 46.561 36.1359 46.6617 36.1359C46.7624 36.1359 46.8617 36.1132 46.9524 36.0695C47.043 36.0257 47.1227 35.9621 47.1853 35.8833L51.8799 29.9633C51.9705 29.8516 52.0948 29.7721 52.2342 29.7365C52.3736 29.701 52.5208 29.7113 52.6538 29.766C52.7869 29.8207 52.8988 29.9169 52.9729 30.0402C53.0471 30.1635 53.0795 30.3074 53.0653 30.4506L51.1162 47.0688H28.8908L26.9381 30.4506C26.9212 30.3063 26.9523 30.1605 27.0266 30.0356C27.1009 29.9107 27.2141 29.8138 27.349 29.7597C27.4836 29.7051 27.6323 29.6957 27.7727 29.7331C27.9131 29.7705 28.0375 29.8526 28.1271 29.967V29.9633Z",
          fill: "#F0F0F0"
        }), /* @__PURE__ */ jsx("path", {
          d: "M29.9488 49.1782H50.0506C50.1894 49.1778 50.3269 49.2047 50.4553 49.2575C50.5837 49.3102 50.7003 49.3878 50.7987 49.4858C50.897 49.5838 50.975 49.7002 51.0282 49.8284C51.0814 49.9566 51.1088 50.094 51.1088 50.2328V51.4328C51.1088 52.0146 50.6361 52.4873 50.0506 52.4873H29.9488C29.81 52.4878 29.6725 52.4609 29.5441 52.4081C29.4158 52.3553 29.2991 52.2777 29.2008 52.1797C29.1025 52.0818 29.0245 51.9654 28.9712 51.8372C28.918 51.709 28.8906 51.5716 28.8906 51.4328V50.2328C28.8906 49.651 29.3634 49.1782 29.9488 49.1782Z",
          fill: "#EAEAEA"
        })]
      });
    case "gold":
      return /* @__PURE__ */ jsxs("svg", {
        width: "60",
        height: "60",
        viewBox: "0 0 80 80",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        children: [/* @__PURE__ */ jsx("path", {
          d: "M38.5396 69.531L31.5687 72.9128C30.7921 73.2911 29.8993 73.3544 29.0771 73.0894C28.255 72.8244 27.5672 72.2516 27.1578 71.491L23.5214 64.6874C23.2819 64.2411 22.944 63.8554 22.5332 63.5592C22.1224 63.2631 21.6495 63.0644 21.1505 62.9783L13.5141 61.651C12.6641 61.5078 11.9035 61.0386 11.3941 60.3432C10.8848 59.6477 10.6669 58.781 10.7868 57.9274L11.8778 50.3055C11.9479 49.806 11.9024 49.2971 11.7448 48.8179C11.5872 48.3388 11.3216 47.9022 10.9687 47.5419L5.57957 42.0074C4.97768 41.3924 4.64063 40.5661 4.64062 39.7055C4.64062 38.845 4.97768 38.0187 5.57957 37.4037L10.9723 31.8692C11.3242 31.5084 11.5886 31.0715 11.7449 30.5923C11.9013 30.1132 11.9455 29.6045 11.8741 29.1055L10.7868 21.4801C10.6669 20.6265 10.8848 19.7597 11.3941 19.0643C11.9035 18.3689 12.6641 17.8996 13.5141 17.7565L21.1541 16.4292C21.6531 16.343 22.126 16.1444 22.5368 15.8482C22.9476 15.5521 23.2856 15.1663 23.525 14.7201L27.1614 7.92009C27.5702 7.15977 28.2571 6.5869 29.0784 6.32125C29.8998 6.05559 30.792 6.11772 31.5687 6.49464L38.5396 9.87646C39.4596 10.3237 40.5396 10.3237 41.4632 9.87646L48.4341 6.49464C49.2107 6.11633 50.1035 6.05306 50.9256 6.31808C51.7478 6.58309 52.4356 7.15585 52.845 7.91646L56.4814 14.7201C56.7209 15.1663 57.0588 15.5521 57.4696 15.8482C57.8804 16.1444 58.3533 16.343 58.8523 16.4292L66.4887 17.7565C67.3387 17.8996 68.0993 18.3689 68.6087 19.0643C69.118 19.7597 69.3359 20.6265 69.2159 21.4801L68.125 29.1019C68.0549 29.6014 68.1004 30.1104 68.258 30.5895C68.4156 31.0687 68.6811 31.5052 69.0341 31.8655L74.4232 37.4001C75.0251 38.0151 75.3622 38.8414 75.3622 39.7019C75.3622 40.5624 75.0251 41.3887 74.4232 42.0037L69.0305 47.5383C68.6786 47.8991 68.4142 48.336 68.2579 48.8151C68.1015 49.2943 68.0573 49.803 68.1287 50.3019L69.2159 57.9237C69.3359 58.7774 69.118 59.6441 68.6087 60.3395C68.0993 61.035 67.3387 61.5042 66.4887 61.6474L58.8523 62.9783C58.3533 63.0644 57.8804 63.2631 57.4696 63.5592C57.0588 63.8554 56.7209 64.2411 56.4814 64.6874L52.845 71.4874C52.4356 71.4868 52.0284 71.5654 51.6434 71.7196C51.2584 71.8739 50.9084 72.1009 50.6133 72.3875C50.3181 72.6742 50.0842 73.0148 49.9248 73.3897C49.7654 73.7646 49.6836 74.1664 49.6836 74.5721V78.0818C49.6836 79.7836 48.3005 81.1666 46.5987 81.1666H27.1578L23.5214 64.6874Z",
          fill: "#F0F0F0"
        }), /* @__PURE__ */ jsx("path", {
          d: "M40 64.5199C26.1927 64.5199 15 53.4072 15 39.7054C15 25.9963 26.1927 14.8872 40 14.8872C53.8073 14.8872 65 25.9999 65 39.7054C65 53.4072 53.8073 64.5199 40 64.5199ZM40 61.2108C51.9636 61.2108 61.6655 51.5818 61.6655 39.7054C61.6655 27.8254 51.9673 18.1963 40 18.1963C28.0364 18.1963 18.3345 27.8254 18.3345 39.7054C18.3345 51.5818 28.0327 61.2108 40 61.2108Z",
          fill: "#EEC437"
        }), /* @__PURE__ */ jsx("path", {
          d: "M28.1271 29.9633L32.8108 35.8833C32.8734 35.9628 32.9532 36.027 33.0442 36.0711C33.1352 36.1153 33.2351 36.1382 33.3362 36.1382C33.4374 36.1382 33.5372 36.1153 33.6282 36.0711C33.7192 36.027 33.7991 35.9628 33.8617 35.8833L39.4762 28.7851C39.5389 28.7057 39.6187 28.6415 39.7097 28.5974C39.8007 28.5532 39.9005 28.5303 40.0017 28.5303C40.1028 28.5303 40.2027 28.5532 40.2937 28.5974C40.3847 28.6415 40.4645 28.7057 40.5271 28.7851L46.1381 35.8833C46.2007 35.9621 46.2803 36.0257 46.371 36.0695C46.4617 36.1132 46.561 36.1359 46.6617 36.1359C46.7624 36.1359 46.8617 36.1132 46.9524 36.0695C47.043 36.0257 47.1227 35.9621 47.1853 35.8833L51.8799 29.9633C51.9705 29.8516 52.0948 29.7721 52.2342 29.7365C52.3736 29.701 52.5208 29.7113 52.6538 29.766C52.7869 29.8207 52.8988 29.9169 52.9729 30.0402C53.0471 30.1635 53.0795 30.3074 53.0653 30.4506L51.1162 47.0688H28.8908L26.9381 30.4506C26.9212 30.3063 26.9523 30.1605 27.0266 30.0356C27.1009 29.9107 27.2141 29.8138 27.349 29.7597C27.4836 29.7051 27.6323 29.6957 27.7727 29.7331C27.9131 29.7705 28.0375 29.8526 28.1271 29.967V29.9633Z",
          fill: "#FFF2A0"
        }), /* @__PURE__ */ jsx("path", {
          d: "M29.9488 49.1782H50.0506C50.1894 49.1778 50.3269 49.2047 50.4553 49.2575C50.5837 49.3102 50.7003 49.3878 50.7987 49.4858C50.897 49.5838 50.975 49.7002 51.0282 49.8284C51.0814 49.9566 51.1088 50.094 51.1088 50.2328V51.4328C51.1088 52.0146 50.6361 52.4873 50.0506 52.4873H29.9488C29.81 52.4878 29.6725 52.4609 29.5441 52.4081C29.4158 52.3553 29.2991 52.2777 29.2008 52.1797C29.1025 52.0818 29.0245 51.9654 28.9712 51.8372C28.918 51.709 28.8906 51.5716 28.8906 51.4328V50.2328C28.8906 49.651 29.3634 49.1782 29.9488 49.1782Z",
          fill: "#FBE975"
        })]
      });
    default:
      return null;
  }
};
const app_vip_tier_$id = UNSAFE_withComponentProps(function VipTierDetail() {
  var _a2, _b;
  const {
    tier
  } = useLoaderData();
  const submit = useSubmit();
  const navigate = useNavigate();
  const navigation = useNavigation();
  const isLoading = navigation.state === "submitting";
  const [name, setName] = useState((tier == null ? void 0 : tier.name) || "");
  const [description, setDescription] = useState((tier == null ? void 0 : tier.description) || "");
  const [entryPoints, setEntryPoints] = useState(((_a2 = tier == null ? void 0 : tier.entryPoints) == null ? void 0 : _a2.toString()) || "0");
  const [icon, setIcon] = useState((tier == null ? void 0 : tier.icon) || "");
  const [defaultIcon, setDefaultIcon] = useState((tier == null ? void 0 : tier.defaultIcon) || "bronze");
  const [iconFile, setIconFile] = useState(null);
  const [benefits, setBenefits] = useState(((_b = tier == null ? void 0 : tier.benefits) == null ? void 0 : _b.map((b) => ({
    ...b,
    value: JSON.parse(b.value || "{}")
  }))) || []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentBenefitType, setCurrentBenefitType] = useState("AMOUNT_DISCOUNT");
  const [currentBenefitValue, setCurrentBenefitValue] = useState({});
  const handleSelectCollections = async () => {
    var _a3;
    const selected = await window.shopify.resourcePicker({
      type: "collection",
      multiple: true,
      selectionIds: ((_a3 = currentBenefitValue.collections) == null ? void 0 : _a3.map((c) => ({
        id: c.id
      }))) || []
    });
    if (selected) {
      const collections = selected.map((r) => ({
        id: r.id,
        title: r.title
      }));
      setCurrentBenefitValue({
        ...currentBenefitValue,
        collections
      });
    }
  };
  const handleAddBenefit = () => {
    setCurrentBenefitType("AMOUNT_DISCOUNT");
    setCurrentBenefitValue({});
    setIsModalOpen(true);
  };
  const handleSaveBenefit = () => {
    setBenefits([...benefits, {
      type: currentBenefitType,
      value: currentBenefitValue
    }]);
    setIsModalOpen(false);
  };
  const handleRemoveBenefit = (index2) => {
    const newBenefits = [...benefits];
    newBenefits.splice(index2, 1);
    setBenefits(newBenefits);
  };
  const handleSave = () => {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("entryPoints", entryPoints);
    formData.append("icon", icon);
    formData.append("defaultIcon", defaultIcon);
    formData.append("benefits", JSON.stringify(benefits));
    submit(formData, {
      method: "post"
    });
  };
  const handleDropZoneDrop = useCallback((_dropFiles, acceptedFiles, _rejectedFiles) => {
    if (acceptedFiles.length > 0) {
      setIconFile(acceptedFiles[0]);
      setIcon(URL.createObjectURL(acceptedFiles[0]));
    }
  }, []);
  const uploadedFile = icon ? /* @__PURE__ */ jsxs(BlockStack, {
    children: [/* @__PURE__ */ jsx(Thumbnail, {
      size: "small",
      alt: (iconFile == null ? void 0 : iconFile.name) || "Tier Icon",
      source: icon
    }), /* @__PURE__ */ jsx(Button, {
      variant: "plain",
      onClick: () => {
        setIcon("");
        setIconFile(null);
      },
      children: "Remove"
    })]
  }) : /* @__PURE__ */ jsx(DropZone, {
    onDrop: handleDropZoneDrop,
    accept: "image/*",
    allowMultiple: false,
    variableHeight: true,
    children: /* @__PURE__ */ jsx(DropZone.FileUpload, {})
  });
  const renderBenefitForm = () => {
    var _a3, _b2, _c, _d;
    const isAmountDiscount = currentBenefitType === "AMOUNT_DISCOUNT";
    const isPercentageDiscount = currentBenefitType === "PERCENTAGE_OFF";
    if (isAmountDiscount || isPercentageDiscount) {
      const isOneTime = currentBenefitValue.method !== "AUTOMATIC";
      return /* @__PURE__ */ jsxs(BlockStack, {
        gap: "400",
        children: [/* @__PURE__ */ jsxs(Box, {
          paddingBlockEnd: "400",
          children: [/* @__PURE__ */ jsx(Text, {
            as: "h3",
            variant: "headingSm",
            children: "Method"
          }), /* @__PURE__ */ jsxs(BlockStack, {
            gap: "200",
            children: [/* @__PURE__ */ jsx(RadioButton, {
              label: "One-time discount code",
              checked: isOneTime,
              id: "one_time",
              name: "discount_method",
              onChange: () => setCurrentBenefitValue({
                ...currentBenefitValue,
                method: "ONE_TIME"
              })
            }), /* @__PURE__ */ jsx(RadioButton, {
              label: "Automatic discount",
              checked: !isOneTime,
              id: "automatic",
              name: "discount_method",
              onChange: () => setCurrentBenefitValue({
                ...currentBenefitValue,
                method: "AUTOMATIC"
              })
            })]
          })]
        }), /* @__PURE__ */ jsxs(InlineStack, {
          gap: "400",
          align: "start",
          children: [/* @__PURE__ */ jsx(Box, {
            width: "50%",
            children: /* @__PURE__ */ jsx(TextField, {
              label: isOneTime ? "Name" : "Automatic discount title",
              value: currentBenefitValue.title,
              onChange: (val) => setCurrentBenefitValue({
                ...currentBenefitValue,
                title: val
              }),
              autoComplete: "off"
            })
          }), /* @__PURE__ */ jsx(Box, {
            width: "50%",
            children: /* @__PURE__ */ jsx(TextField, {
              label: isAmountDiscount ? "Customer gets X discount" : "Customer gets X% discount",
              type: "number",
              value: currentBenefitValue.amount,
              onChange: (val) => setCurrentBenefitValue({
                ...currentBenefitValue,
                amount: val
              }),
              autoComplete: "off",
              prefix: isAmountDiscount ? "$" : void 0,
              suffix: isPercentageDiscount ? "%" : void 0
            })
          })]
        }), isOneTime && /* @__PURE__ */ jsx(Box, {
          children: /* @__PURE__ */ jsx(Text, {
            as: "p",
            variant: "bodyMd",
            children: "Visible on storefront"
          })
        }), /* @__PURE__ */ jsxs(Box, {
          children: [/* @__PURE__ */ jsx(Text, {
            as: "h3",
            variant: "headingSm",
            children: "Minimum order value"
          }), /* @__PURE__ */ jsxs(BlockStack, {
            gap: "200",
            children: [/* @__PURE__ */ jsx(RadioButton, {
              label: "None",
              checked: !currentBenefitValue.minOrderValue,
              id: "min_order_none",
              name: "min_order",
              onChange: () => setCurrentBenefitValue({
                ...currentBenefitValue,
                minOrderValue: null
              })
            }), /* @__PURE__ */ jsx(RadioButton, {
              label: "Set minimum amount",
              checked: currentBenefitValue.minOrderValue !== null && currentBenefitValue.minOrderValue !== void 0,
              id: "min_order_set",
              name: "min_order",
              onChange: () => setCurrentBenefitValue({
                ...currentBenefitValue,
                minOrderValue: "0"
              })
            }), currentBenefitValue.minOrderValue !== null && currentBenefitValue.minOrderValue !== void 0 && /* @__PURE__ */ jsx(TextField, {
              label: "Minimum amount",
              type: "number",
              value: currentBenefitValue.minOrderValue,
              onChange: (val) => setCurrentBenefitValue({
                ...currentBenefitValue,
                minOrderValue: val
              }),
              autoComplete: "off",
              prefix: "$",
              labelHidden: true
            })]
          })]
        }), isOneTime && /* @__PURE__ */ jsxs(Box, {
          children: [/* @__PURE__ */ jsx(Text, {
            as: "h3",
            variant: "headingSm",
            children: "Reward expiry"
          }), /* @__PURE__ */ jsxs(BlockStack, {
            gap: "200",
            children: [/* @__PURE__ */ jsx(RadioButton, {
              label: "Never expire",
              checked: !currentBenefitValue.expiryDays,
              id: "expiry_never",
              name: "expiry",
              onChange: () => setCurrentBenefitValue({
                ...currentBenefitValue,
                expiryDays: null
              })
            }), /* @__PURE__ */ jsx(RadioButton, {
              label: "Expire after X days",
              checked: currentBenefitValue.expiryDays !== null && currentBenefitValue.expiryDays !== void 0,
              id: "expiry_days",
              name: "expiry",
              onChange: () => setCurrentBenefitValue({
                ...currentBenefitValue,
                expiryDays: "30"
              })
            }), currentBenefitValue.expiryDays !== null && currentBenefitValue.expiryDays !== void 0 && /* @__PURE__ */ jsx(TextField, {
              label: "Days",
              type: "number",
              value: currentBenefitValue.expiryDays,
              onChange: (val) => {
                const num = parseInt(val);
                if (num > 3600) return;
                setCurrentBenefitValue({
                  ...currentBenefitValue,
                  expiryDays: val
                });
              },
              autoComplete: "off",
              suffix: "days",
              helpText: "Max 3600 days",
              labelHidden: true
            })]
          })]
        }), /* @__PURE__ */ jsxs(Box, {
          children: [/* @__PURE__ */ jsx(Text, {
            as: "h3",
            variant: "headingSm",
            children: "Combine with other discounts"
          }), /* @__PURE__ */ jsxs(BlockStack, {
            gap: "200",
            children: [/* @__PURE__ */ jsx(Checkbox, {
              label: "Product discount",
              checked: (_a3 = currentBenefitValue.combinesWith) == null ? void 0 : _a3.product,
              onChange: (val) => setCurrentBenefitValue({
                ...currentBenefitValue,
                combinesWith: {
                  ...currentBenefitValue.combinesWith,
                  product: val
                }
              })
            }), /* @__PURE__ */ jsx(Checkbox, {
              label: "Order discount",
              checked: (_b2 = currentBenefitValue.combinesWith) == null ? void 0 : _b2.order,
              onChange: (val) => setCurrentBenefitValue({
                ...currentBenefitValue,
                combinesWith: {
                  ...currentBenefitValue.combinesWith,
                  order: val
                }
              })
            }), /* @__PURE__ */ jsx(Checkbox, {
              label: "Free shipping",
              checked: (_c = currentBenefitValue.combinesWith) == null ? void 0 : _c.shipping,
              onChange: (val) => setCurrentBenefitValue({
                ...currentBenefitValue,
                combinesWith: {
                  ...currentBenefitValue.combinesWith,
                  shipping: val
                }
              })
            })]
          })]
        }), /* @__PURE__ */ jsxs(Box, {
          children: [/* @__PURE__ */ jsx(Text, {
            as: "h3",
            variant: "headingSm",
            children: "Applied to"
          }), /* @__PURE__ */ jsxs(BlockStack, {
            gap: "200",
            children: [/* @__PURE__ */ jsx(RadioButton, {
              label: "All Products",
              checked: !currentBenefitValue.appliedTo || currentBenefitValue.appliedTo === "ALL",
              id: "applied_all",
              name: "applied_to",
              onChange: () => setCurrentBenefitValue({
                ...currentBenefitValue,
                appliedTo: "ALL"
              })
            }), /* @__PURE__ */ jsx(RadioButton, {
              label: "Specific collections",
              checked: currentBenefitValue.appliedTo === "COLLECTIONS",
              id: "applied_collections",
              name: "applied_to",
              onChange: () => setCurrentBenefitValue({
                ...currentBenefitValue,
                appliedTo: "COLLECTIONS"
              })
            }), currentBenefitValue.appliedTo === "COLLECTIONS" && /* @__PURE__ */ jsxs(BlockStack, {
              gap: "200",
              children: [((_d = currentBenefitValue.collections) == null ? void 0 : _d.length) > 0 ? /* @__PURE__ */ jsx(InlineStack, {
                gap: "200",
                children: currentBenefitValue.collections.map((c) => /* @__PURE__ */ jsx(Box, {
                  background: "bg-surface-secondary",
                  padding: "200",
                  borderRadius: "200",
                  children: /* @__PURE__ */ jsx(Text, {
                    as: "span",
                    variant: "bodySm",
                    children: c.title
                  })
                }, c.id))
              }) : /* @__PURE__ */ jsx(Text, {
                as: "p",
                tone: "subdued",
                children: "No collections selected"
              }), /* @__PURE__ */ jsx(Button, {
                onClick: handleSelectCollections,
                children: "Select Collections"
              })]
            })]
          })]
        })]
      });
    }
    switch (currentBenefitType) {
      case "FREE_SHIPPING":
        return /* @__PURE__ */ jsx(TextField, {
          label: "Maximum Shipping Amount (Optional)",
          type: "number",
          value: currentBenefitValue.maxAmount,
          onChange: (val) => setCurrentBenefitValue({
            ...currentBenefitValue,
            maxAmount: val
          }),
          autoComplete: "off",
          prefix: "$",
          helpText: "Leave blank for unlimited"
        });
      case "BONUS_POINTS":
        return /* @__PURE__ */ jsxs(BlockStack, {
          gap: "400",
          children: [/* @__PURE__ */ jsx(TextField, {
            label: "Points Amount",
            type: "number",
            value: currentBenefitValue.points,
            onChange: (val) => setCurrentBenefitValue({
              ...currentBenefitValue,
              points: val
            }),
            autoComplete: "off"
          }), /* @__PURE__ */ jsx(TextField, {
            label: "Points Multiplier",
            type: "number",
            value: currentBenefitValue.multiplier || "1.00",
            onChange: (val) => setCurrentBenefitValue({
              ...currentBenefitValue,
              multiplier: val
            }),
            autoComplete: "off",
            step: 0.01,
            helpText: "Example: 1.00 (Standard), 1.25 (1.25x Points)"
          })]
        });
      default:
        return null;
    }
  };
  const getBenefitSummary = (b) => {
    const val = b.value;
    switch (b.type) {
      case "AMOUNT_DISCOUNT":
        return `$${val.amount} off (${val.method === "ONE_TIME" ? "One-time" : "Automatic"})`;
      case "PERCENTAGE_OFF":
        return `${val.percentage}% off`;
      case "FREE_SHIPPING":
        return `Free Shipping ${val.maxAmount ? `(up to $${val.maxAmount})` : ""}`;
      case "BONUS_POINTS":
        return `${val.points} Bonus Points (Multiplier: ${val.multiplier || "1.00"}x)`;
      default:
        return b.type;
    }
  };
  return /* @__PURE__ */ jsxs(Page, {
    title: tier ? "Edit VIP Tier" : "Add VIP Tier",
    backAction: {
      content: "VIP Tiers",
      onAction: () => navigate("/app/vip_tier")
    },
    primaryAction: {
      content: "Save",
      onAction: handleSave,
      loading: isLoading
    },
    children: [/* @__PURE__ */ jsx(BlockStack, {
      gap: "500",
      children: /* @__PURE__ */ jsx(Layout, {
        children: /* @__PURE__ */ jsx(Layout.Section, {
          children: /* @__PURE__ */ jsxs(BlockStack, {
            gap: "500",
            children: [/* @__PURE__ */ jsx(Card, {
              children: /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                children: [/* @__PURE__ */ jsx(Text, {
                  as: "h2",
                  variant: "headingSm",
                  children: "Tier Details"
                }), /* @__PURE__ */ jsx(TextField, {
                  label: "Tier Name",
                  value: name,
                  onChange: setName,
                  autoComplete: "off"
                }), /* @__PURE__ */ jsx(TextField, {
                  label: "Tier Description",
                  value: description,
                  onChange: setDescription,
                  autoComplete: "off",
                  multiline: 3
                }), /* @__PURE__ */ jsx(TextField, {
                  label: "Entry Points",
                  type: "number",
                  value: entryPoints,
                  onChange: setEntryPoints,
                  autoComplete: "off",
                  helpText: "Points required to enter this tier"
                }), /* @__PURE__ */ jsxs(Box, {
                  paddingBlockStart: "400",
                  children: [/* @__PURE__ */ jsx(Text, {
                    as: "h3",
                    variant: "headingSm",
                    children: "Tier Icon"
                  }), /* @__PURE__ */ jsxs(BlockStack, {
                    gap: "400",
                    children: [/* @__PURE__ */ jsx(Box, {
                      children: /* @__PURE__ */ jsx(Text, {
                        as: "p",
                        variant: "bodyMd",
                        tone: "subdued",
                        children: "Select a default icon or upload your own."
                      })
                    }), /* @__PURE__ */ jsxs(InlineStack, {
                      gap: "400",
                      children: [/* @__PURE__ */ jsxs(InlineStack, {
                        gap: "200",
                        blockAlign: "center",
                        children: [/* @__PURE__ */ jsx(RadioButton, {
                          label: "Bronze",
                          checked: defaultIcon === "bronze",
                          id: "icon_bronze",
                          name: "default_icon",
                          onChange: () => setDefaultIcon("bronze")
                        }), /* @__PURE__ */ jsx(TierIcon, {
                          type: "bronze"
                        })]
                      }), /* @__PURE__ */ jsxs(InlineStack, {
                        gap: "200",
                        blockAlign: "center",
                        children: [/* @__PURE__ */ jsx(RadioButton, {
                          label: "Silver",
                          checked: defaultIcon === "silver",
                          id: "icon_silver",
                          name: "default_icon",
                          onChange: () => setDefaultIcon("silver")
                        }), /* @__PURE__ */ jsx(TierIcon, {
                          type: "silver"
                        })]
                      }), /* @__PURE__ */ jsxs(InlineStack, {
                        gap: "200",
                        blockAlign: "center",
                        children: [/* @__PURE__ */ jsx(RadioButton, {
                          label: "Gold",
                          checked: defaultIcon === "gold",
                          id: "icon_gold",
                          name: "default_icon",
                          onChange: () => setDefaultIcon("gold")
                        }), /* @__PURE__ */ jsx(TierIcon, {
                          type: "gold"
                        })]
                      })]
                    }), /* @__PURE__ */ jsxs(Box, {
                      paddingBlockStart: "200",
                      children: [/* @__PURE__ */ jsx(Text, {
                        as: "p",
                        variant: "bodyMd",
                        children: "Upload Custom Icon (Overrides default)"
                      }), uploadedFile]
                    })]
                  })]
                })]
              })
            }), /* @__PURE__ */ jsx(Card, {
              children: /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                children: [/* @__PURE__ */ jsxs(InlineStack, {
                  align: "space-between",
                  children: [/* @__PURE__ */ jsx(Text, {
                    as: "h2",
                    variant: "headingSm",
                    children: "Benefits"
                  }), /* @__PURE__ */ jsx(Button, {
                    onClick: handleAddBenefit,
                    icon: PlusIcon,
                    children: "Add Benefit"
                  })]
                }), benefits.length === 0 ? /* @__PURE__ */ jsx(Text, {
                  as: "p",
                  tone: "subdued",
                  children: "No benefits added yet."
                }) : /* @__PURE__ */ jsx(BlockStack, {
                  gap: "300",
                  children: benefits.map((b, index2) => /* @__PURE__ */ jsx(Box, {
                    padding: "300",
                    background: "bg-surface-secondary",
                    borderRadius: "200",
                    children: /* @__PURE__ */ jsxs(InlineStack, {
                      align: "space-between",
                      blockAlign: "center",
                      children: [/* @__PURE__ */ jsxs(BlockStack, {
                        gap: "100",
                        children: [/* @__PURE__ */ jsx(Text, {
                          as: "span",
                          fontWeight: "bold",
                          children: b.type.replace(/_/g, " ")
                        }), /* @__PURE__ */ jsx(Text, {
                          as: "span",
                          variant: "bodySm",
                          tone: "subdued",
                          children: getBenefitSummary(b)
                        })]
                      }), /* @__PURE__ */ jsx(Button, {
                        icon: DeleteIcon,
                        variant: "plain",
                        tone: "critical",
                        onClick: () => handleRemoveBenefit(index2)
                      })]
                    })
                  }, index2))
                })]
              })
            })]
          })
        })
      })
    }), /* @__PURE__ */ jsx(Modal, {
      open: isModalOpen,
      onClose: () => setIsModalOpen(false),
      title: "Add Benefit",
      primaryAction: {
        content: "Add",
        onAction: handleSaveBenefit
      },
      secondaryActions: [{
        content: "Cancel",
        onAction: () => setIsModalOpen(false)
      }],
      children: /* @__PURE__ */ jsx(Modal.Section, {
        children: /* @__PURE__ */ jsxs(BlockStack, {
          gap: "400",
          children: [/* @__PURE__ */ jsx(Select, {
            label: "Benefit Type",
            options: [{
              label: "Amount Discount",
              value: "AMOUNT_DISCOUNT"
            }, {
              label: "% Off Discount",
              value: "PERCENTAGE_OFF"
            }, {
              label: "Free Shipping",
              value: "FREE_SHIPPING"
            }, {
              label: "Bonus Points",
              value: "BONUS_POINTS"
            }],
            value: currentBenefitType,
            onChange: (val) => {
              setCurrentBenefitType(val);
              setCurrentBenefitValue({});
            }
          }), /* @__PURE__ */ jsx(Divider, {}), renderBenefitForm()]
        })
      })
    })]
  });
});
const route18 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$4,
  default: app_vip_tier_$id,
  loader: loader$5
}, Symbol.toStringTag, { value: "Module" }));
const ALL_EARNING_WAYS = [
  { type: "SIGN_UP", label: "Sign up" },
  { type: "PLACE_ORDER", label: "Place an order" },
  { type: "FOLLOW_X", label: "Follow on X" },
  { type: "FOLLOW_INSTAGRAM", label: "Follow on Instagram" },
  { type: "FOLLOW_TIKTOK", label: "Follow on TikTok" },
  { type: "LIKE_FACEBOOK", label: "Like Facebook page" },
  { type: "SHARE_X", label: "Share link on X" },
  { type: "SHARE_FACEBOOK", label: "Share link on Facebook" },
  { type: "VISIT_LINK", label: "Visit a link" },
  { type: "SUBSCRIBE_NEWSLETTER", label: "Subscribe to newsletter" },
  { type: "BIRTHDAY", label: "Birthday points" }
];
function WaysToEarn({ activeRules, onChange, pointsName }) {
  const [popoverActive, setPopoverActive] = useState(false);
  const [editingRule, setEditingRule] = useState(null);
  const [isNewRule, setIsNewRule] = useState(false);
  const togglePopover = useCallback(
    () => setPopoverActive((active) => !active),
    []
  );
  const availableOptions = ALL_EARNING_WAYS.filter(
    (option) => !activeRules.some((rule) => rule.type === option.type)
  );
  const handleAddWay = (type) => {
    var _a2;
    const label2 = ((_a2 = ALL_EARNING_WAYS.find((w) => w.type === type)) == null ? void 0 : _a2.label) || "";
    const newRule = {
      type,
      title: label2,
      points: 100,
      // Default points
      isEnabled: true,
      settings: {}
      // Default empty settings
    };
    if (type === "PLACE_ORDER") {
      newRule.settings = {
        rewardType: "fixed",
        // or 'percentage'
        pointsPerUnit: 10,
        currencyUnit: 1,
        awardTrigger: "fulfilled",
        // or 'placed'
        excludedProducts: [],
        vipMultiplier: false,
        redirectUrl: "/"
        // Default to home
      };
    } else if (type === "FOLLOW_X") {
      newRule.settings = { username: "" };
    } else if (type === "FOLLOW_INSTAGRAM") {
      newRule.settings = { username: "" };
    } else if (type === "FOLLOW_TIKTOK") {
      newRule.settings = { username: "" };
    } else if (type === "LIKE_FACEBOOK") {
      newRule.settings = { pageName: "" };
    } else if (type === "SHARE_X") {
      newRule.settings = { url: "", message: "" };
    } else if (type === "SHARE_FACEBOOK") {
      newRule.settings = { url: "", message: "" };
    } else if (type === "VISIT_LINK") {
      newRule.settings = { url: "", buttonLabel: "Visit Link" };
    } else if (type === "SUBSCRIBE_NEWSLETTER") {
      newRule.settings = { buttonLabel: "Subscribe" };
    }
    setEditingRule(newRule);
    setIsNewRule(true);
    setPopoverActive(false);
  };
  const handleEditRule = (rule) => {
    setEditingRule({ ...rule });
    setIsNewRule(false);
  };
  const handleSaveRule = (rule) => {
    if (isNewRule) {
      onChange([...activeRules, rule]);
    } else {
      onChange(
        activeRules.map((r) => r.type === rule.type ? rule : r)
      );
    }
    setEditingRule(null);
  };
  const handleDeleteRule = (type) => {
    onChange(activeRules.filter((r) => r.type !== type));
    setEditingRule(null);
  };
  const handleCancelEdit = () => {
    setEditingRule(null);
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Card, { children: /* @__PURE__ */ jsxs(BlockStack, { gap: "400", children: [
      /* @__PURE__ */ jsxs(InlineStack, { align: "space-between", blockAlign: "center", children: [
        /* @__PURE__ */ jsxs(Text, { as: "h3", variant: "headingSm", children: [
          "Ways to earn ",
          pointsName
        ] }),
        /* @__PURE__ */ jsx(Box, { children: /* @__PURE__ */ jsx(
          Popover,
          {
            active: popoverActive,
            activator: /* @__PURE__ */ jsx(Button, { onClick: togglePopover, variant: "primary", children: "Add way to earn" }),
            onClose: togglePopover,
            autofocusTarget: "none",
            children: /* @__PURE__ */ jsx(
              ActionList,
              {
                actionRole: "menuitem",
                items: availableOptions.map((option) => ({
                  content: option.label,
                  onAction: () => handleAddWay(option.type)
                }))
              }
            )
          }
        ) })
      ] }),
      /* @__PURE__ */ jsx(Box, { paddingBlockStart: "200", children: activeRules.length === 0 ? /* @__PURE__ */ jsx(Text, { as: "p", tone: "subdued", children: 'No earning ways configured yet. Click "Add way to earn" to start.' }) : /* @__PURE__ */ jsx(BlockStack, { gap: "300", children: activeRules.map((rule) => /* @__PURE__ */ jsx(Card, { children: /* @__PURE__ */ jsxs(InlineStack, { align: "space-between", blockAlign: "center", children: [
        /* @__PURE__ */ jsxs(BlockStack, { gap: "100", children: [
          /* @__PURE__ */ jsx(Text, { as: "h3", variant: "headingSm", children: rule.title }),
          /* @__PURE__ */ jsx(Text, { as: "p", tone: "subdued", children: getRuleSummary(rule, pointsName) })
        ] }),
        /* @__PURE__ */ jsx(Button, { onClick: () => handleEditRule(rule), children: "Edit" })
      ] }) }, rule.type)) }) })
    ] }) }),
    editingRule && /* @__PURE__ */ jsx(
      WayToEarnConfig,
      {
        rule: editingRule,
        onSave: handleSaveRule,
        onCancel: handleCancelEdit,
        onDelete: () => handleDeleteRule(editingRule.type),
        isNew: isNewRule,
        pointsName
      }
    )
  ] });
}
function getRuleSummary(rule, pointsName) {
  if (rule.type === "SIGN_UP") return `${rule.points} ${pointsName} for signing up`;
  if (rule.type === "PLACE_ORDER") {
    if (rule.settings.rewardType === "percentage") {
      return `Earn ${rule.points} ${pointsName} for every ${rule.settings.currencyUnit || "$1"} spent`;
    }
    return `Earn ${rule.points} ${pointsName} for every order`;
  }
  return `${rule.points} ${pointsName}`;
}
function WayToEarnConfig({
  rule,
  onSave,
  onCancel,
  onDelete,
  isNew,
  pointsName
}) {
  const [points, setPoints] = useState(rule.points);
  const [settings, setSettings] = useState(rule.settings);
  const handleSave = () => {
    onSave({ ...rule, points, settings });
  };
  const renderSpecificSettings = () => {
    switch (rule.type) {
      case "SIGN_UP":
        return /* @__PURE__ */ jsxs(Text, { as: "p", tone: "subdued", children: [
          "Customers earn ",
          pointsName,
          " when they create an account."
        ] });
      case "PLACE_ORDER":
        return /* @__PURE__ */ jsxs(BlockStack, { gap: "400", children: [
          /* @__PURE__ */ jsxs(Text, { as: "p", tone: "subdued", children: [
            "Earn ",
            pointsName,
            " for every order placed."
          ] }),
          /* @__PURE__ */ jsx(
            Select,
            {
              label: "Earning Type",
              options: [
                { label: `Fixed ${pointsName} per order`, value: "fixed" },
                { label: `${pointsName} per currency spent`, value: "percentage" }
              ],
              value: settings.rewardType,
              onChange: (val) => setSettings({ ...settings, rewardType: val })
            }
          ),
          /* @__PURE__ */ jsx(
            Select,
            {
              label: `Award ${pointsName} When`,
              options: [
                { label: "Order is fulfilled", value: "fulfilled" },
                { label: "Order is placed", value: "placed" }
              ],
              value: settings.awardTrigger,
              onChange: (val) => setSettings({ ...settings, awardTrigger: val })
            }
          ),
          /* @__PURE__ */ jsx(
            Checkbox,
            {
              label: "Enable VIP Tier Multipliers",
              checked: settings.vipMultiplier,
              onChange: (val) => setSettings({ ...settings, vipMultiplier: val })
            }
          ),
          /* @__PURE__ */ jsx(
            TextField,
            {
              label: "Redirect URL",
              value: settings.redirectUrl,
              onChange: (val) => setSettings({ ...settings, redirectUrl: val }),
              autoComplete: "off",
              placeholder: "/",
              helpText: "The URL to redirect to when 'Keep Shopping' is clicked. Default: /"
            }
          )
        ] });
      case "FOLLOW_X":
        return /* @__PURE__ */ jsx(
          TextField,
          {
            label: "X Username",
            value: settings.username,
            onChange: (val) => setSettings({ ...settings, username: val }),
            prefix: "@",
            autoComplete: "off",
            helpText: `Link: https://x.com/${settings.username || ""}`
          }
        );
      case "FOLLOW_INSTAGRAM":
        return /* @__PURE__ */ jsx(
          TextField,
          {
            label: "Instagram Username",
            value: settings.username,
            onChange: (val) => setSettings({ ...settings, username: val }),
            prefix: "@",
            autoComplete: "off",
            helpText: `Link: https://www.instagram.com/${settings.username || ""}`
          }
        );
      case "FOLLOW_TIKTOK":
        return /* @__PURE__ */ jsx(
          TextField,
          {
            label: "TikTok Username",
            value: settings.username,
            onChange: (val) => setSettings({ ...settings, username: val }),
            prefix: "@",
            autoComplete: "off",
            helpText: `Link: https://www.tiktok.com/${settings.username || ""}`
          }
        );
      case "LIKE_FACEBOOK":
        return /* @__PURE__ */ jsx(
          TextField,
          {
            label: "Facebook Page Name",
            value: settings.pageName,
            onChange: (val) => setSettings({ ...settings, pageName: val }),
            prefix: "facebook.com/",
            autoComplete: "off",
            helpText: `Link: https://www.facebook.com/${settings.pageName || ""}`
          }
        );
      case "SHARE_X":
        return /* @__PURE__ */ jsxs(BlockStack, { gap: "400", children: [
          /* @__PURE__ */ jsx(
            TextField,
            {
              label: "Link URL to Share",
              value: settings.url,
              onChange: (val) => setSettings({ ...settings, url: val }),
              autoComplete: "off"
            }
          ),
          /* @__PURE__ */ jsx(
            TextField,
            {
              label: "Message to Share",
              value: settings.message,
              onChange: (val) => setSettings({ ...settings, message: val }),
              autoComplete: "off",
              multiline: 3
            }
          )
        ] });
      case "SHARE_FACEBOOK":
        return /* @__PURE__ */ jsxs(BlockStack, { gap: "400", children: [
          /* @__PURE__ */ jsx(Banner, { tone: "info", children: "Ensure you have checked Facebook's redirect URL sharing documentation." }),
          /* @__PURE__ */ jsx(
            TextField,
            {
              label: "Link URL to Share",
              value: settings.url,
              onChange: (val) => setSettings({ ...settings, url: val }),
              autoComplete: "off"
            }
          ),
          /* @__PURE__ */ jsx(
            TextField,
            {
              label: "Message to Share",
              value: settings.message,
              onChange: (val) => setSettings({ ...settings, message: val }),
              autoComplete: "off",
              multiline: 3
            }
          )
        ] });
      case "VISIT_LINK":
        return /* @__PURE__ */ jsxs(BlockStack, { gap: "400", children: [
          /* @__PURE__ */ jsx(
            TextField,
            {
              label: "Target URL",
              value: settings.url,
              onChange: (val) => setSettings({ ...settings, url: val }),
              autoComplete: "off"
            }
          ),
          /* @__PURE__ */ jsx(
            TextField,
            {
              label: "Button Label",
              value: settings.buttonLabel,
              onChange: (val) => setSettings({ ...settings, buttonLabel: val }),
              autoComplete: "off"
            }
          )
        ] });
      case "SUBSCRIBE_NEWSLETTER":
        return /* @__PURE__ */ jsxs(BlockStack, { gap: "400", children: [
          /* @__PURE__ */ jsx(
            TextField,
            {
              label: "Button Label",
              value: settings.buttonLabel,
              onChange: (val) => setSettings({ ...settings, buttonLabel: val }),
              autoComplete: "off",
              placeholder: "Subscribe"
            }
          ),
          /* @__PURE__ */ jsx(
            TextField,
            {
              label: "Popup Title",
              value: settings.popupTitle,
              onChange: (val) => setSettings({ ...settings, popupTitle: val }),
              autoComplete: "off",
              placeholder: "Stay in the Loop"
            }
          ),
          /* @__PURE__ */ jsx(
            TextField,
            {
              label: "Popup Subtitle",
              value: settings.popupSubtitle,
              onChange: (val) => setSettings({ ...settings, popupSubtitle: val }),
              autoComplete: "off",
              placeholder: "Enter your email"
            }
          ),
          /* @__PURE__ */ jsx(
            TextField,
            {
              label: "Warning Text",
              value: settings.popupWarning,
              onChange: (val) => setSettings({ ...settings, popupWarning: val }),
              autoComplete: "off",
              placeholder: "By signing up, I agree...",
              multiline: 2
            }
          )
        ] });
      case "BIRTHDAY":
        return /* @__PURE__ */ jsxs(Text, { as: "p", tone: "subdued", children: [
          "Customers receive ",
          pointsName,
          " on their birthday (if set in account)."
        ] });
      default:
        return null;
    }
  };
  return /* @__PURE__ */ jsx(
    Modal,
    {
      open: true,
      onClose: onCancel,
      title: isNew ? `Add ${rule.title}` : `Edit ${rule.title}`,
      primaryAction: {
        content: "Save",
        onAction: handleSave
      },
      secondaryActions: [
        {
          content: "Cancel",
          onAction: onCancel
        },
        ...isNew ? [] : [
          {
            content: "Delete",
            onAction: onDelete,
            destructive: true
          }
        ]
      ],
      children: /* @__PURE__ */ jsx(Modal.Section, { children: /* @__PURE__ */ jsxs(FormLayout, { children: [
        /* @__PURE__ */ jsx(
          TextField,
          {
            label: "Points Amount",
            type: "number",
            value: String(points),
            onChange: (val) => setPoints(Number(val)),
            autoComplete: "off"
          }
        ),
        renderSpecificSettings()
      ] }) })
    }
  );
}
const ALL_REDEEM_WAYS = [
  { type: "AMOUNT_DISCOUNT", label: "Amount discount" },
  { type: "PERCENTAGE_OFF", label: "% off discount" },
  { type: "FREE_SHIPPING", label: "Free shipping" },
  { type: "FREE_PRODUCT", label: "Free product" }
];
const VIP_TIERS_OPTIONS = [
  { label: "Bronze", value: "Bronze" },
  { label: "Silver", value: "Silver" },
  { label: "Gold", value: "Gold" }
];
function WaysToRedeem({ collections, vipTiers = [], activeRules, onChange, pointsName }) {
  const [popoverActive, setPopoverActive] = useState(false);
  const [editingRule, setEditingRule] = useState(null);
  const [isNewRule, setIsNewRule] = useState(false);
  const togglePopover = useCallback(
    () => setPopoverActive((active) => !active),
    []
  );
  const handleAddWay = (type) => {
    var _a2;
    const label2 = ((_a2 = ALL_REDEEM_WAYS.find((w) => w.type === type)) == null ? void 0 : _a2.label) || "";
    const newRule = {
      id: Date.now().toString(),
      type,
      title: label2,
      pointsCost: 500,
      isEnabled: true,
      settings: {
        rewardType: "fixed",
        discountAmount: 10,
        exchangePoints: 100,
        exchangeDiscount: 1,
        vipAvailability: "all",
        vipTiers: [],
        minOrderValue: "",
        rewardExpiry: "",
        appliedTo: "all",
        combination: {
          product: false,
          order: false,
          shipping: false
        },
        purchaseType: "both",
        collectionIds: [],
        collectionTitles: [],
        appliedCollectionIds: [],
        appliedCollectionTitles: []
      }
    };
    if (type === "FREE_PRODUCT") {
      newRule.settings.discountPercentage = 100;
    }
    setEditingRule(newRule);
    setIsNewRule(true);
    setPopoverActive(false);
  };
  const handleEditRule = (rule) => {
    setEditingRule(JSON.parse(JSON.stringify(rule)));
    setIsNewRule(false);
  };
  const handleSaveRule = (rule) => {
    if (isNewRule) {
      onChange([...activeRules, rule]);
    } else {
      onChange(
        activeRules.map((r) => r.id === rule.id ? rule : r)
      );
    }
    setEditingRule(null);
  };
  const handleDeleteRule = (id) => {
    onChange(activeRules.filter((r) => r.id !== id));
    setEditingRule(null);
  };
  const handleCancelEdit = () => {
    setEditingRule(null);
  };
  const getRuleSummary2 = (rule, pointsName2) => {
    if (rule.type === "AMOUNT_DISCOUNT") {
      if (rule.settings.rewardType === "custom") {
        return `Customer selects ${pointsName2} to redeem for discount (${rule.settings.exchangePoints || 100} ${pointsName2} = $${rule.settings.exchangeDiscount || 1})`;
      }
      return `${rule.pointsCost} ${pointsName2} for $${rule.settings.discountAmount} discount`;
    }
    if (rule.type === "PERCENTAGE_OFF") {
      return `${rule.pointsCost} ${pointsName2} for ${rule.settings.discountAmount}% off`;
    }
    if (rule.type === "FREE_SHIPPING") {
      return `${rule.pointsCost} ${pointsName2} for free shipping`;
    }
    if (rule.type === "FREE_PRODUCT") {
      return `${rule.pointsCost} ${pointsName2} for ${rule.settings.discountPercentage}% off specific collections`;
    }
    return "";
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Card, { children: /* @__PURE__ */ jsxs(BlockStack, { gap: "400", children: [
      /* @__PURE__ */ jsxs(InlineStack, { align: "space-between", blockAlign: "center", children: [
        /* @__PURE__ */ jsxs(Text, { as: "h3", variant: "headingSm", children: [
          "Ways to redeem ",
          pointsName
        ] }),
        /* @__PURE__ */ jsx(Box, { children: /* @__PURE__ */ jsx(
          Popover,
          {
            active: popoverActive,
            activator: /* @__PURE__ */ jsx(Button, { onClick: togglePopover, variant: "primary", children: "Add way to redeem" }),
            onClose: togglePopover,
            autofocusTarget: "none",
            children: /* @__PURE__ */ jsx(
              ActionList,
              {
                actionRole: "menuitem",
                items: ALL_REDEEM_WAYS.map((option) => ({
                  content: option.label,
                  onAction: () => handleAddWay(option.type)
                }))
              }
            )
          }
        ) })
      ] }),
      /* @__PURE__ */ jsx(Box, { paddingBlockStart: "200", children: /* @__PURE__ */ jsx(BlockStack, { gap: "400", align: "center", inlineAlign: "center", children: /* @__PURE__ */ jsxs(Text, { as: "p", variant: "bodyMd", tone: "subdued", children: [
        "Set rewards for redeeming ",
        pointsName
      ] }) }) }),
      /* @__PURE__ */ jsx(Box, { paddingBlockStart: "200", children: activeRules.length > 0 && /* @__PURE__ */ jsx(BlockStack, { gap: "300", children: activeRules.map((rule) => /* @__PURE__ */ jsx(Card, { children: /* @__PURE__ */ jsxs(InlineStack, { align: "space-between", blockAlign: "center", children: [
        /* @__PURE__ */ jsxs(BlockStack, { gap: "100", children: [
          /* @__PURE__ */ jsx(Text, { as: "h3", variant: "headingSm", children: rule.title }),
          /* @__PURE__ */ jsx(Text, { as: "p", tone: "subdued", children: getRuleSummary2(rule, pointsName) })
        ] }),
        /* @__PURE__ */ jsx(Button, { onClick: () => handleEditRule(rule), children: "Edit" })
      ] }) }, rule.id)) }) })
    ] }) }),
    editingRule && /* @__PURE__ */ jsx(
      WayToRedeemConfig,
      {
        rule: editingRule,
        onSave: handleSaveRule,
        onCancel: handleCancelEdit,
        onDelete: () => handleDeleteRule(editingRule.id),
        isNew: isNewRule,
        collections,
        vipTiers,
        pointsName
      }
    )
  ] });
}
function WayToRedeemConfig({
  rule,
  onSave,
  onCancel,
  onDelete,
  isNew,
  collections,
  vipTiers = [],
  pointsName
}) {
  const [currentRule, setCurrentRule] = useState(rule);
  const { settings } = currentRule;
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerAction, setPickerAction] = useState(null);
  const updateSettings = (newSettings) => {
    setCurrentRule({
      ...currentRule,
      settings: { ...currentRule.settings, ...newSettings }
    });
  };
  const handleSave = () => {
    onSave(currentRule);
  };
  const handleOpenPicker = (action2) => {
    setPickerAction(action2);
    setPickerOpen(true);
  };
  const handlePickerSelection = (selectedIds) => {
    const selectedCollections = collections.filter((c) => selectedIds.includes(c.id));
    const ids = selectedCollections.map((c) => c.id);
    const titles = selectedCollections.map((c) => c.title);
    if (pickerAction === "free_product") {
      updateSettings({ collectionIds: ids, collectionTitles: titles });
    } else if (pickerAction === "applied_to") {
      updateSettings({ appliedCollectionIds: ids, appliedCollectionTitles: titles });
    }
    setPickerOpen(false);
    setPickerAction(null);
  };
  const handleRemoveCollection = (index2, action2) => {
    if (action2 === "free_product") {
      const newIds = [...settings.collectionIds || []];
      const newTitles = [...settings.collectionTitles || []];
      newIds.splice(index2, 1);
      newTitles.splice(index2, 1);
      updateSettings({ collectionIds: newIds, collectionTitles: newTitles });
    } else {
      const newIds = [...settings.appliedCollectionIds || []];
      const newTitles = [...settings.appliedCollectionTitles || []];
      newIds.splice(index2, 1);
      newTitles.splice(index2, 1);
      updateSettings({ appliedCollectionIds: newIds, appliedCollectionTitles: newTitles });
    }
  };
  const renderRewardSettings = () => {
    switch (currentRule.type) {
      case "AMOUNT_DISCOUNT":
        return /* @__PURE__ */ jsxs(BlockStack, { gap: "400", children: [
          /* @__PURE__ */ jsx(Text, { as: "h3", variant: "headingSm", children: "Set reward" }),
          /* @__PURE__ */ jsx(
            RadioButton,
            {
              label: `Fixed number of ${pointsName}`,
              helpText: `Customer gets a discount for a fixed number of ${pointsName}`,
              checked: settings.rewardType === "fixed",
              id: `reward_fixed_${currentRule.id}`,
              name: `rewardType_${currentRule.id}`,
              onChange: () => updateSettings({ rewardType: "fixed" })
            }
          ),
          /* @__PURE__ */ jsx(
            RadioButton,
            {
              label: `Custom number of ${pointsName}`,
              helpText: `Customer can select the number of ${pointsName} to spend`,
              checked: settings.rewardType === "custom",
              id: `reward_custom_${currentRule.id}`,
              name: `rewardType_${currentRule.id}`,
              onChange: () => updateSettings({ rewardType: "custom" })
            }
          ),
          settings.rewardType === "fixed" ? /* @__PURE__ */ jsxs(BlockStack, { gap: "300", children: [
            /* @__PURE__ */ jsxs(InlineStack, { gap: "300", align: "start", blockAlign: "end", children: [
              /* @__PURE__ */ jsx(
                TextField,
                {
                  label: `${pointsName} cost`,
                  type: "number",
                  value: String(currentRule.pointsCost),
                  onChange: (val) => setCurrentRule({ ...currentRule, pointsCost: Number(val) }),
                  autoComplete: "off",
                  prefix: pointsName
                }
              ),
              /* @__PURE__ */ jsx(
                TextField,
                {
                  label: "Discount value",
                  type: "number",
                  value: String(settings.discountAmount),
                  onChange: (val) => updateSettings({ discountAmount: Number(val) }),
                  autoComplete: "off",
                  prefix: "$"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs(Text, { as: "p", tone: "subdued", children: [
              "Customer gets $",
              settings.discountAmount,
              " discount for ",
              currentRule.pointsCost,
              " ",
              pointsName,
              "."
            ] })
          ] }) : /* @__PURE__ */ jsxs(BlockStack, { gap: "400", children: [
            /* @__PURE__ */ jsxs(InlineStack, { gap: "300", align: "start", blockAlign: "end", children: [
              /* @__PURE__ */ jsx(
                TextField,
                {
                  label: `For every X ${pointsName}`,
                  type: "number",
                  value: String(settings.exchangePoints || 100),
                  onChange: (val) => updateSettings({ exchangePoints: Number(val) }),
                  autoComplete: "off",
                  suffix: pointsName
                }
              ),
              /* @__PURE__ */ jsx(
                TextField,
                {
                  label: "Customer gets X discount",
                  type: "number",
                  value: String(settings.exchangeDiscount || 1),
                  onChange: (val) => updateSettings({ exchangeDiscount: Number(val) }),
                  autoComplete: "off",
                  prefix: "$"
                }
              )
            ] }),
            /* @__PURE__ */ jsx(
              Checkbox,
              {
                label: "Set minimum number of points spent",
                checked: !!settings.minPointsSpent,
                onChange: (val) => updateSettings({ minPointsSpent: val ? 100 : void 0 })
              }
            ),
            !!settings.minPointsSpent && /* @__PURE__ */ jsx(Box, { paddingInlineStart: "400", children: /* @__PURE__ */ jsx(
              TextField,
              {
                label: "Minimum points",
                type: "number",
                value: String(settings.minPointsSpent),
                onChange: (val) => updateSettings({ minPointsSpent: Number(val) }),
                autoComplete: "off"
              }
            ) }),
            /* @__PURE__ */ jsx(
              Checkbox,
              {
                label: "Set maximum number of points spent",
                checked: !!settings.maxPointsSpent,
                onChange: (val) => updateSettings({ maxPointsSpent: val ? 1e3 : void 0 })
              }
            ),
            !!settings.maxPointsSpent && /* @__PURE__ */ jsx(Box, { paddingInlineStart: "400", children: /* @__PURE__ */ jsx(
              TextField,
              {
                label: "Maximum points",
                type: "number",
                value: String(settings.maxPointsSpent),
                onChange: (val) => updateSettings({ maxPointsSpent: Number(val) }),
                autoComplete: "off"
              }
            ) })
          ] })
        ] });
      case "PERCENTAGE_OFF":
        return /* @__PURE__ */ jsxs(BlockStack, { gap: "400", children: [
          /* @__PURE__ */ jsx(Text, { as: "h3", variant: "headingSm", children: "Set reward" }),
          /* @__PURE__ */ jsxs(InlineStack, { gap: "300", align: "start", blockAlign: "end", children: [
            /* @__PURE__ */ jsx(
              TextField,
              {
                label: `${pointsName} cost`,
                type: "number",
                value: String(currentRule.pointsCost),
                onChange: (val) => setCurrentRule({ ...currentRule, pointsCost: Number(val) }),
                autoComplete: "off",
                prefix: pointsName
              }
            ),
            /* @__PURE__ */ jsx(
              TextField,
              {
                label: "Discount percentage",
                type: "number",
                value: String(settings.discountAmount),
                onChange: (val) => updateSettings({ discountAmount: Number(val) }),
                autoComplete: "off",
                suffix: "%"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs(Text, { as: "p", tone: "subdued", children: [
            "Customer gets ",
            settings.discountAmount,
            "% discount for ",
            currentRule.pointsCost,
            " ",
            pointsName,
            "."
          ] })
        ] });
      case "FREE_SHIPPING":
        return /* @__PURE__ */ jsxs(BlockStack, { gap: "400", children: [
          /* @__PURE__ */ jsx(Text, { as: "h3", variant: "headingSm", children: "Set reward" }),
          /* @__PURE__ */ jsx(
            TextField,
            {
              label: `${pointsName} cost`,
              type: "number",
              value: String(currentRule.pointsCost),
              onChange: (val) => setCurrentRule({ ...currentRule, pointsCost: Number(val) }),
              autoComplete: "off",
              prefix: pointsName
            }
          ),
          /* @__PURE__ */ jsxs(Text, { as: "p", tone: "subdued", children: [
            "Customer gets Free Shipping for ",
            currentRule.pointsCost,
            " ",
            pointsName,
            "."
          ] })
        ] });
      case "FREE_PRODUCT":
        return /* @__PURE__ */ jsxs(BlockStack, { gap: "400", children: [
          /* @__PURE__ */ jsx(Text, { as: "h3", variant: "headingSm", children: "Set reward" }),
          /* @__PURE__ */ jsxs(BlockStack, { gap: "200", children: [
            /* @__PURE__ */ jsx(Text, { as: "p", variant: "bodyMd", children: "Select Collections" }),
            /* @__PURE__ */ jsxs(InlineStack, { gap: "200", wrap: true, children: [
              settings.collectionTitles && settings.collectionTitles.length > 0 ? settings.collectionTitles.map((title, index2) => /* @__PURE__ */ jsx(Tag, { onRemove: () => handleRemoveCollection(index2, "free_product"), children: title }, index2)) : /* @__PURE__ */ jsx(Text, { as: "p", tone: "subdued", children: "No collections selected" }),
              /* @__PURE__ */ jsx(Button, { onClick: () => handleOpenPicker("free_product"), children: "Browse" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs(InlineStack, { gap: "300", align: "start", blockAlign: "end", children: [
            /* @__PURE__ */ jsx(
              TextField,
              {
                label: `${pointsName} cost`,
                type: "number",
                value: String(currentRule.pointsCost),
                onChange: (val) => setCurrentRule({ ...currentRule, pointsCost: Number(val) }),
                autoComplete: "off",
                prefix: pointsName
              }
            ),
            /* @__PURE__ */ jsx(
              TextField,
              {
                label: "Discount percentage",
                type: "number",
                value: String(settings.discountPercentage),
                onChange: (val) => updateSettings({ discountPercentage: Number(val) }),
                autoComplete: "off",
                suffix: "%"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs(Text, { as: "p", tone: "subdued", children: [
            "Customer gets ",
            settings.discountPercentage,
            "% discount on selected collections for ",
            currentRule.pointsCost,
            " ",
            pointsName,
            "."
          ] })
        ] });
      default:
        return null;
    }
  };
  const renderVIPTiers = () => {
    return /* @__PURE__ */ jsxs(BlockStack, { gap: "400", children: [
      /* @__PURE__ */ jsx(Text, { as: "h3", variant: "headingSm", children: "VIP tiers" }),
      /* @__PURE__ */ jsx(
        RadioButton,
        {
          label: "Available on all tiers",
          checked: settings.vipAvailability === "all",
          id: `vip_all_${currentRule.id}`,
          name: `vipAvailability_${currentRule.id}`,
          onChange: () => updateSettings({ vipAvailability: "all" })
        }
      ),
      /* @__PURE__ */ jsx(
        RadioButton,
        {
          label: "Limit availability to specific tiers",
          checked: settings.vipAvailability === "specific",
          id: `vip_specific_${currentRule.id}`,
          name: `vipAvailability_${currentRule.id}`,
          onChange: () => updateSettings({ vipAvailability: "specific" })
        }
      ),
      settings.vipAvailability === "specific" && /* @__PURE__ */ jsx(Box, { paddingInlineStart: "400", children: /* @__PURE__ */ jsx(
        ChoiceList,
        {
          title: "Select VIP Tiers",
          titleHidden: true,
          choices: vipTiers.length > 0 ? vipTiers.map((tier) => ({ label: tier.name, value: tier.id })) : VIP_TIERS_OPTIONS,
          selected: settings.vipTiers || [],
          onChange: (val) => updateSettings({ vipTiers: val }),
          allowMultiple: true
        }
      ) })
    ] });
  };
  const renderAdditionalSettings = () => {
    return /* @__PURE__ */ jsxs(BlockStack, { gap: "400", children: [
      /* @__PURE__ */ jsx(Text, { as: "h3", variant: "headingSm", children: "Additional settings" }),
      /* @__PURE__ */ jsx(
        TextField,
        {
          label: "Minimum order value",
          value: settings.minOrderValue,
          onChange: (val) => updateSettings({ minOrderValue: val }),
          placeholder: "None",
          autoComplete: "off",
          type: "number",
          prefix: "$",
          helpText: "Leave empty for None"
        }
      ),
      /* @__PURE__ */ jsx(
        TextField,
        {
          label: "Reward expiry",
          value: settings.rewardExpiry,
          onChange: (val) => updateSettings({ rewardExpiry: val }),
          placeholder: "Never expire",
          autoComplete: "off",
          type: "number",
          suffix: "days",
          helpText: "Leave empty for Never expire"
        }
      ),
      (currentRule.type === "AMOUNT_DISCOUNT" || currentRule.type === "PERCENTAGE_OFF") && /* @__PURE__ */ jsx(
        Select,
        {
          label: "Applied to",
          options: [
            { label: "All Products", value: "all" },
            { label: "Specific collections", value: "collections" }
          ],
          value: settings.appliedTo,
          onChange: (val) => updateSettings({ appliedTo: val })
        }
      ),
      settings.appliedTo === "collections" && /* @__PURE__ */ jsxs(BlockStack, { gap: "200", children: [
        /* @__PURE__ */ jsx(Text, { as: "p", variant: "bodyMd", children: "Selected Collections" }),
        /* @__PURE__ */ jsxs(InlineStack, { gap: "200", wrap: true, children: [
          settings.appliedCollectionTitles && settings.appliedCollectionTitles.length > 0 ? settings.appliedCollectionTitles.map((title, index2) => /* @__PURE__ */ jsx(Tag, { onRemove: () => handleRemoveCollection(index2, "applied_to"), children: title }, index2)) : /* @__PURE__ */ jsx(Text, { as: "p", tone: "subdued", children: "No collections selected" }),
          /* @__PURE__ */ jsx(Button, { onClick: () => handleOpenPicker("applied_to"), children: "Browse" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Box, { children: [
        /* @__PURE__ */ jsx(Text, { as: "p", variant: "bodyMd", children: "Combine with other discounts" }),
        /* @__PURE__ */ jsxs(LegacyStack, { vertical: true, spacing: "tight", children: [
          /* @__PURE__ */ jsx(
            Checkbox,
            {
              label: "Product discount",
              checked: settings.combination.product,
              onChange: (val) => updateSettings({ combination: { ...settings.combination, product: val } })
            }
          ),
          /* @__PURE__ */ jsx(
            Checkbox,
            {
              label: "Order discount",
              checked: settings.combination.order,
              onChange: (val) => updateSettings({ combination: { ...settings.combination, order: val } })
            }
          ),
          /* @__PURE__ */ jsx(
            Checkbox,
            {
              label: "Free shipping",
              checked: settings.combination.shipping,
              onChange: (val) => updateSettings({ combination: { ...settings.combination, shipping: val } })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsx(
        Select,
        {
          label: "Purchase Type",
          options: [
            { label: "One-time purchase", value: "one-time" },
            { label: "Subscription", value: "subscription" },
            { label: "Both", value: "both" }
          ],
          value: settings.purchaseType,
          onChange: (val) => updateSettings({ purchaseType: val })
        }
      )
    ] });
  };
  return /* @__PURE__ */ jsx(
    Modal,
    {
      open: true,
      onClose: onCancel,
      title: isNew ? `Add ${currentRule.title}` : `Edit ${currentRule.title}`,
      primaryAction: {
        content: "Save",
        onAction: handleSave
      },
      secondaryActions: [
        {
          content: "Cancel",
          onAction: onCancel
        },
        ...isNew ? [] : [
          {
            content: "Delete",
            onAction: onDelete,
            destructive: true
          }
        ]
      ],
      children: /* @__PURE__ */ jsxs(Modal.Section, { children: [
        /* @__PURE__ */ jsxs(FormLayout, { children: [
          /* @__PURE__ */ jsx(
            TextField,
            {
              label: "Title",
              value: currentRule.title,
              onChange: (val) => setCurrentRule({ ...currentRule, title: val }),
              autoComplete: "off"
            }
          ),
          renderRewardSettings(),
          /* @__PURE__ */ jsx(Box, { paddingBlockStart: "400", children: renderVIPTiers() }),
          /* @__PURE__ */ jsx(Box, { paddingBlockStart: "400", children: renderAdditionalSettings() })
        ] }),
        pickerOpen && /* @__PURE__ */ jsx(
          Modal,
          {
            open: pickerOpen,
            onClose: () => setPickerOpen(false),
            title: "Select Collections",
            primaryAction: {
              content: "Done",
              onAction: () => setPickerOpen(false)
            },
            children: /* @__PURE__ */ jsx(Modal.Section, { children: /* @__PURE__ */ jsx(
              ChoiceList,
              {
                title: "Collections",
                titleHidden: true,
                choices: collections.map((c) => ({ label: c.title, value: c.id })),
                selected: pickerAction === "free_product" ? settings.collectionIds || [] : settings.appliedCollectionIds || [],
                onChange: handlePickerSelection,
                allowMultiple: true
              }
            ) })
          }
        )
      ] })
    }
  );
}
const loader$4 = async ({
  request
}) => {
  const {
    admin,
    session
  } = await authenticate.admin(request);
  const response = await admin.graphql(`#graphql
      query {
        collections(first: 50) {
          edges {
            node {
              id
              title
            }
          }
        }
      }`);
  const responseJson = await response.json();
  let settings = await prisma.programSetting.findUnique({
    where: {
      shop: session.shop
    }
  });
  if (!settings) {
    settings = await prisma.programSetting.create({
      data: {
        shop: session.shop
      }
    });
  }
  const vipTiers = await prisma.vipTier.findMany({
    where: {
      shop: session.shop
    },
    select: {
      id: true,
      name: true
    }
  });
  return {
    collections: responseJson.data.collections.edges.map((edge) => ({
      id: edge.node.id,
      title: edge.node.title
    })),
    vipTiers,
    settings
  };
};
const action$3 = async ({
  request
}) => {
  const {
    admin,
    session
  } = await authenticate.admin(request);
  const formData = await request.formData();
  const payload = JSON.parse(formData.get("payload"));
  await prisma.programSetting.update({
    where: {
      shop: session.shop
    },
    data: {
      pointsName: payload.pointsName,
      discountCodePrefix: payload.discountCodePrefix,
      pointExpiry: payload.pointExpiry,
      pointExpiryMonths: payload.pointExpiryMonths ? parseInt(payload.pointExpiryMonths) : null,
      excludeShipping: payload.excludeShipping,
      excludeTaxes: payload.excludeTaxes,
      deductPoints: payload.deductPoints,
      excludedTags: payload.excludedTags,
      maxPointsPerCustomer: payload.maxPointsPerCustomer ? parseInt(payload.maxPointsPerCustomer) : null,
      waysToEarn: JSON.stringify(payload.waysToEarn),
      waysToRedeem: JSON.stringify(payload.waysToRedeem)
    }
  });
  const metafields = [{
    namespace: "loyalty",
    key: "ways_to_earn",
    type: "json",
    value: JSON.stringify(payload.waysToEarn)
  }, {
    namespace: "loyalty",
    key: "ways_to_redeem",
    type: "json",
    value: JSON.stringify(payload.waysToRedeem)
  }, {
    namespace: "loyalty",
    key: "points_name",
    type: "single_line_text_field",
    value: payload.pointsName
  }];
  const shopData = await admin.graphql(`{ shop { id } }`);
  const shopJson = await shopData.json();
  const shopId = shopJson.data.shop.id;
  for (const field of metafields) {
    await admin.graphql(`#graphql
      mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
        metafieldsSet(metafields: $metafields) {
          metafields {
            id
            namespace
            key
          }
          userErrors {
            field
            message
          }
        }
      }`, {
      variables: {
        metafields: [{
          ownerId: shopId,
          namespace: field.namespace,
          key: field.key,
          type: field.type,
          value: field.value
        }]
      }
    });
  }
  return {
    success: true
  };
};
const app_additional = UNSAFE_withComponentProps(function ProgramSetting() {
  var _a2, _b;
  const {
    collections,
    vipTiers,
    settings
  } = useLoaderData();
  const submit = useSubmit();
  const navigation = useNavigation();
  const isSaving = navigation.state === "submitting";
  const [pointsName, setPointsName] = useState(settings.pointsName || "points");
  const [prefix, setPrefix] = useState(settings.discountCodePrefix || "LOV");
  const [expiry, setExpiry] = useState(settings.pointExpiry || "never");
  const [expiryMonths, setExpiryMonths] = useState(((_a2 = settings.pointExpiryMonths) == null ? void 0 : _a2.toString()) || "");
  const [deductPoints, setDeductPoints] = useState(settings.deductPoints || "never");
  const [customerTags, setCustomerTags] = useState(settings.excludedTags || "");
  const [maxPoints, setMaxPoints] = useState(!!settings.maxPointsPerCustomer);
  const [maxPointsValue, setMaxPointsValue] = useState(((_b = settings.maxPointsPerCustomer) == null ? void 0 : _b.toString()) || "");
  const [excludeShipping, setExcludeShipping] = useState(settings.excludeShipping || false);
  const [excludeTaxes, setExcludeTaxes] = useState(settings.excludeTaxes || false);
  const initialWaysToEarn = settings.waysToEarn ? JSON.parse(settings.waysToEarn) : [];
  const initialWaysToRedeem = settings.waysToRedeem ? JSON.parse(settings.waysToRedeem) : [];
  const [activeEarnRules, setActiveEarnRules] = useState(initialWaysToEarn);
  const [activeRedeemRules, setActiveRedeemRules] = useState(initialWaysToRedeem);
  const handleSave = () => {
    const payload = {
      pointsName,
      discountCodePrefix: prefix,
      pointExpiry: expiry,
      pointExpiryMonths: expiry === "months" ? expiryMonths : null,
      excludeShipping,
      excludeTaxes,
      deductPoints,
      excludedTags: customerTags,
      maxPointsPerCustomer: maxPoints ? maxPointsValue : null,
      waysToEarn: activeEarnRules,
      waysToRedeem: activeRedeemRules
    };
    submit({
      payload: JSON.stringify(payload)
    }, {
      method: "post"
    });
  };
  return /* @__PURE__ */ jsx(Page, {
    title: "Loyalty program",
    primaryAction: {
      content: "Save",
      onAction: handleSave,
      loading: isSaving
    },
    children: /* @__PURE__ */ jsxs(BlockStack, {
      gap: "500",
      children: [/* @__PURE__ */ jsx(Card, {
        children: /* @__PURE__ */ jsxs(BlockStack, {
          gap: "400",
          children: [/* @__PURE__ */ jsxs(InlineStack, {
            align: "space-between",
            children: [/* @__PURE__ */ jsxs(Text, {
              as: "h2",
              variant: "bodyMd",
              fontWeight: "medium",
              children: ["2/6 Steps ", /* @__PURE__ */ jsx("strong", {
                children: "Set up points program"
              })]
            }), /* @__PURE__ */ jsxs(InlineStack, {
              gap: "200",
              children: [/* @__PURE__ */ jsx(Button, {
                size: "slim",
                children: "Skip"
              }), /* @__PURE__ */ jsx(Button, {
                variant: "primary",
                size: "slim",
                tone: "critical",
                children: "Next"
              })]
            })]
          }), /* @__PURE__ */ jsx(ProgressBar, {
            progress: 33,
            size: "small",
            tone: "highlight"
          })]
        })
      }), /* @__PURE__ */ jsxs(Layout, {
        children: [/* @__PURE__ */ jsx(Layout.Section, {
          children: /* @__PURE__ */ jsxs(BlockStack, {
            gap: "500",
            children: [/* @__PURE__ */ jsx(WaysToEarn, {
              activeRules: activeEarnRules,
              onChange: setActiveEarnRules,
              pointsName
            }), /* @__PURE__ */ jsx(WaysToRedeem, {
              collections,
              vipTiers,
              activeRules: activeRedeemRules,
              onChange: setActiveRedeemRules,
              pointsName
            })]
          })
        }), /* @__PURE__ */ jsx(Layout.Section, {
          variant: "oneThird",
          children: /* @__PURE__ */ jsxs(BlockStack, {
            gap: "500",
            children: [/* @__PURE__ */ jsx(Card, {
              children: /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                children: [/* @__PURE__ */ jsx(Text, {
                  as: "h3",
                  variant: "headingSm",
                  children: "Points name"
                }), /* @__PURE__ */ jsx(Text, {
                  as: "p",
                  variant: "bodyMd",
                  tone: "subdued",
                  children: "This will be visible for customers on the storefront"
                }), /* @__PURE__ */ jsx(TextField, {
                  label: "Points name",
                  labelHidden: true,
                  value: pointsName,
                  onChange: setPointsName,
                  autoComplete: "off"
                })]
              })
            }), /* @__PURE__ */ jsx(Card, {
              children: /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                children: [/* @__PURE__ */ jsx(Text, {
                  as: "h3",
                  variant: "headingSm",
                  children: "Discount code prefix"
                }), /* @__PURE__ */ jsx(Text, {
                  as: "p",
                  variant: "bodyMd",
                  tone: "subdued",
                  children: "Customize the prefix for all loyalty program discount codes. Previous codes will remain valid."
                }), /* @__PURE__ */ jsx(TextField, {
                  label: "Prefix",
                  value: prefix,
                  onChange: setPrefix,
                  autoComplete: "off",
                  helpText: "3-4 letters only"
                })]
              })
            }), /* @__PURE__ */ jsx(Card, {
              children: /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                children: [/* @__PURE__ */ jsx(Text, {
                  as: "h3",
                  variant: "headingSm",
                  children: "Point expiry"
                }), /* @__PURE__ */ jsx(Text, {
                  as: "p",
                  variant: "bodyMd",
                  tone: "subdued",
                  children: "Set an expiry date for points after customer inactivity."
                }), /* @__PURE__ */ jsxs(BlockStack, {
                  gap: "200",
                  children: [/* @__PURE__ */ jsx(RadioButton, {
                    label: "Never expire",
                    checked: expiry === "never",
                    id: "never",
                    name: "expiry",
                    onChange: () => setExpiry("never")
                  }), /* @__PURE__ */ jsx(RadioButton, {
                    label: "Expire after X months",
                    checked: expiry === "months",
                    id: "months",
                    name: "expiry",
                    onChange: () => setExpiry("months")
                  }), expiry === "months" && /* @__PURE__ */ jsx(Box, {
                    paddingInlineStart: "400",
                    children: /* @__PURE__ */ jsx(TextField, {
                      label: "Months",
                      type: "number",
                      value: expiryMonths,
                      onChange: setExpiryMonths,
                      autoComplete: "off"
                    })
                  })]
                })]
              })
            }), /* @__PURE__ */ jsx(Card, {
              children: /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                children: [/* @__PURE__ */ jsx(Text, {
                  as: "h3",
                  variant: "headingSm",
                  children: "Point calculation for orders"
                }), /* @__PURE__ */ jsx(Text, {
                  as: "p",
                  variant: "bodyMd",
                  tone: "subdued",
                  children: "Calculate points"
                }), /* @__PURE__ */ jsxs(BlockStack, {
                  gap: "200",
                  children: [/* @__PURE__ */ jsx(Checkbox, {
                    label: "Excluding shipping",
                    checked: excludeShipping,
                    onChange: setExcludeShipping
                  }), /* @__PURE__ */ jsx(Checkbox, {
                    label: "Excluding taxes",
                    checked: excludeTaxes,
                    onChange: setExcludeTaxes
                  })]
                })]
              })
            }), /* @__PURE__ */ jsx(Card, {
              children: /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                children: [/* @__PURE__ */ jsx(Text, {
                  as: "h3",
                  variant: "headingSm",
                  children: "Automatically deduct points"
                }), /* @__PURE__ */ jsx(Text, {
                  as: "p",
                  variant: "bodyMd",
                  tone: "subdued",
                  children: "Automatically deduct points when an order is refunded"
                }), /* @__PURE__ */ jsxs(BlockStack, {
                  gap: "200",
                  children: [/* @__PURE__ */ jsx(RadioButton, {
                    label: "Never",
                    checked: deductPoints === "never",
                    id: "deductNever",
                    name: "deductPoints",
                    onChange: () => setDeductPoints("never")
                  }), /* @__PURE__ */ jsx(RadioButton, {
                    label: "Refunded/partially refunded",
                    checked: deductPoints === "refunded",
                    id: "deductRefunded",
                    name: "deductPoints",
                    onChange: () => setDeductPoints("refunded")
                  })]
                })]
              })
            }), /* @__PURE__ */ jsx(Card, {
              children: /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                children: [/* @__PURE__ */ jsx(Text, {
                  as: "h3",
                  variant: "headingSm",
                  children: "Exclude customers"
                }), /* @__PURE__ */ jsx(Text, {
                  as: "p",
                  variant: "bodyMd",
                  tone: "subdued",
                  children: "Exclude customers from earning and redeeming points based on their tags"
                }), /* @__PURE__ */ jsx(TextField, {
                  label: "Customer Tags",
                  value: customerTags,
                  onChange: setCustomerTags,
                  autoComplete: "off",
                  placeholder: "Customer Tags"
                }), /* @__PURE__ */ jsx(Checkbox, {
                  label: "Set maximum number of points earned per customer",
                  checked: maxPoints,
                  onChange: setMaxPoints
                }), maxPoints && /* @__PURE__ */ jsx(Box, {
                  paddingInlineStart: "400",
                  children: /* @__PURE__ */ jsx(TextField, {
                    label: "Maximum Points",
                    type: "number",
                    value: maxPointsValue,
                    onChange: setMaxPointsValue,
                    autoComplete: "off"
                  })
                })]
              })
            })]
          })
        })]
      })]
    })
  });
});
const route19 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$3,
  default: app_additional,
  loader: loader$4
}, Symbol.toStringTag, { value: "Module" }));
const loader$3 = async ({
  request
}) => {
  const {
    session
  } = await authenticate.admin(request);
  const shop = session.shop;
  const customers = await prisma.customer.findMany({
    where: {
      shop
    },
    orderBy: {
      joinedAt: "desc"
    }
  });
  const tiers = await prisma.vipTier.findMany({
    where: {
      shop
    },
    orderBy: {
      entryPoints: "asc"
    },
    select: {
      name: true
    }
  });
  return {
    customers: customers.map((c) => {
      const fullName = `${c.firstName || ""} ${c.lastName || ""}`.trim();
      return {
        id: c.id,
        name: fullName || c.email || c.id,
        email: c.email || "-",
        points: c.points,
        lifetimePoints: c.lifetimePoints,
        tier: c.tier,
        birthday: "-",
        updated: new Date(c.joinedAt).toISOString().slice(0, 19).replace("T", " ")
      };
    }),
    tiers: tiers.map((t) => t.name)
  };
};
const action$2 = async ({
  request
}) => {
  const {
    admin,
    session
  } = await authenticate.admin(request);
  const shop = session.shop;
  const formData = await request.formData();
  const intent = formData.get("intent");
  if (intent === "import_all") {
    const tiers = await prisma.vipTier.findMany({
      where: {
        shop
      },
      orderBy: {
        entryPoints: "asc"
      }
    });
    const defaultTier = tiers.length > 0 ? tiers[0].name : "Bronze";
    let all = [];
    let after = null;
    let hasNext = true;
    while (hasNext) {
      const q = `#graphql
        query {
          customers(first: 100${after ? `, after: "${after}"` : ""}) {
            edges { cursor node { id email firstName lastName createdAt } }
            pageInfo { hasNextPage endCursor }
          }
        }`;
      const resp = await admin.graphql(q);
      const json = await resp.json();
      const edges = json.data.customers.edges || [];
      all = all.concat(edges.map((e) => ({
        id: e.node.id,
        firstName: e.node.firstName,
        lastName: e.node.lastName,
        email: e.node.email,
        joinedAt: e.node.createdAt
      })));
      hasNext = json.data.customers.pageInfo.hasNextPage;
      after = json.data.customers.pageInfo.endCursor;
    }
    const existingCustomers = await prisma.customer.findMany({
      where: {
        shop
      },
      select: {
        email: true,
        id: true
      }
    });
    const existingEmails = new Set(existingCustomers.map((c) => c.email).filter(Boolean));
    const existingIds = new Set(existingCustomers.map((c) => c.id));
    const newCustomers = all.filter((c) => !existingIds.has(c.id) && (!c.email || !existingEmails.has(c.email)));
    if (newCustomers.length > 0) {
      await prisma.$transaction([prisma.customer.createMany({
        data: newCustomers.map((c) => ({
          id: c.id,
          shop,
          points: 0,
          lifetimePoints: 0,
          tier: defaultTier,
          joinedAt: new Date(c.joinedAt),
          firstName: c.firstName,
          lastName: c.lastName,
          email: c.email
        }))
      }), prisma.pointTransaction.createMany({
        data: newCustomers.map((c) => ({
          customerId: c.id,
          shop,
          amount: 0,
          type: "TIER_UPGRADE",
          description: defaultTier,
          createdAt: /* @__PURE__ */ new Date()
        }))
      })]);
      for (const c of newCustomers) {
        await admin.graphql(`#graphql
          mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
            metafieldsSet(metafields: $metafields) {
              metafields { id }
              userErrors { field message }
            }
          }`, {
          variables: {
            metafields: [{
              ownerId: c.id,
              namespace: "$app",
              key: "loyalty_points",
              type: "number_integer",
              value: "0"
            }, {
              ownerId: c.id,
              namespace: "$app",
              key: "loyalty_tier",
              type: "single_line_text_field",
              value: String(defaultTier)
            }]
          }
        });
      }
    }
    for (const ec of existingCustomers) {
      const fullCustomer = await prisma.customer.findUnique({
        where: {
          id: ec.id
        }
      });
      if (fullCustomer) {
        await admin.graphql(`#graphql
              mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
                metafieldsSet(metafields: $metafields) {
                  metafields { id }
                  userErrors { field message }
                }
              }`, {
          variables: {
            metafields: [{
              ownerId: ec.id,
              namespace: "$app",
              key: "loyalty_points",
              type: "number_integer",
              value: String(fullCustomer.points || 0)
            }, {
              ownerId: ec.id,
              namespace: "$app",
              key: "loyalty_tier",
              type: "single_line_text_field",
              value: String(fullCustomer.tier || "Bronze")
            }, ...fullCustomer.birthday ? [{
              ownerId: ec.id,
              namespace: "$app",
              key: "birthday",
              type: "single_line_text_field",
              value: String(fullCustomer.birthday)
            }] : []]
          }
        });
      }
    }
    return {
      ok: true,
      imported: newCustomers.length
    };
  }
  if (intent === "update") {
    const id = formData.get("id");
    const points = parseInt(formData.get("points") || "0", 10);
    const lifetimePoints = parseInt(formData.get("lifetimePoints") || "0", 10);
    const tiers = await prisma.vipTier.findMany({
      where: {
        shop
      },
      orderBy: {
        entryPoints: "desc"
      }
      // Highest first
    });
    let newTier = "Bronze";
    for (const t of tiers) {
      if (lifetimePoints >= t.entryPoints) {
        newTier = t.name;
        break;
      }
    }
    const customer = await prisma.customer.findUnique({
      where: {
        id
      }
    });
    const oldTier = (customer == null ? void 0 : customer.tier) || "Bronze";
    await prisma.customer.update({
      where: {
        id
      },
      data: {
        points,
        lifetimePoints,
        tier: newTier
      }
    });
    if (oldTier !== newTier) {
      await prisma.pointTransaction.create({
        data: {
          customerId: id,
          shop,
          amount: 0,
          type: "TIER_UPGRADE",
          description: newTier,
          createdAt: /* @__PURE__ */ new Date()
        }
      });
    }
    await admin.graphql(`#graphql
      mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
        metafieldsSet(metafields: $metafields) {
          metafields { id }
          userErrors { field message }
        }
      }`, {
      variables: {
        metafields: [{
          ownerId: id,
          namespace: "$app",
          key: "loyalty_points",
          type: "number_integer",
          value: String(points)
        }, {
          ownerId: id,
          namespace: "$app",
          key: "loyalty_tier",
          type: "single_line_text_field",
          value: String(newTier)
        }]
      }
    });
    const recentActivity = await prisma.pointTransaction.findMany({
      where: {
        customerId: id
      },
      orderBy: {
        createdAt: "desc"
      },
      take: 10
    });
    await admin.graphql(`#graphql
      mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
        metafieldsSet(metafields: $metafields) {
          metafields { id }
          userErrors { field message }
        }
      }`, {
      variables: {
        metafields: [{
          ownerId: id,
          namespace: "loyalty",
          key: "activity",
          type: "json",
          value: JSON.stringify(recentActivity)
        }]
      }
    });
    return {
      ok: true
    };
  }
  return {
    ok: false
  };
};
const app_customers = UNSAFE_withComponentProps(function Customers({
  loaderData
}) {
  const {
    customers,
    tiers
  } = loaderData;
  const submit = useSubmit();
  const navigation = useNavigation();
  useNavigate();
  const resourceName = {
    singular: "customer",
    plural: "customers"
  };
  const {
    selectedResources,
    allResourcesSelected,
    handleSelectionChange
  } = useIndexResourceState(customers);
  const [queryValue, setQueryValue] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editPoints, setEditPoints] = useState("0");
  const [editLifetimePoints, setEditLifetimePoints] = useState("0");
  const [editTier, setEditTier] = useState(tiers[0] || "Bronze");
  const rowMarkup = customers.map(({
    id,
    name,
    email,
    points,
    lifetimePoints,
    tier,
    birthday,
    updated
  }, index2) => /* @__PURE__ */ jsxs(IndexTable.Row, {
    id,
    selected: selectedResources.includes(id),
    position: index2,
    children: [/* @__PURE__ */ jsx(IndexTable.Cell, {
      children: /* @__PURE__ */ jsx(Text, {
        variant: "bodyMd",
        fontWeight: "bold",
        as: "span",
        children: name
      })
    }), /* @__PURE__ */ jsx(IndexTable.Cell, {
      children: email
    }), /* @__PURE__ */ jsx(IndexTable.Cell, {
      children: editingId === id ? /* @__PURE__ */ jsxs(BlockStack, {
        gap: "200",
        children: [/* @__PURE__ */ jsx(TextField, {
          value: editPoints,
          onChange: setEditPoints,
          type: "number",
          autoComplete: "off",
          label: "Balance"
        }), /* @__PURE__ */ jsx(TextField, {
          value: editLifetimePoints,
          onChange: setEditLifetimePoints,
          type: "number",
          autoComplete: "off",
          label: "Lifetime"
        })]
      }) : /* @__PURE__ */ jsxs(BlockStack, {
        children: [/* @__PURE__ */ jsxs(Text, {
          as: "span",
          children: ["Balance: ", points]
        }), /* @__PURE__ */ jsxs(Text, {
          as: "span",
          tone: "subdued",
          children: ["Lifetime: ", lifetimePoints || 0]
        })]
      })
    }), /* @__PURE__ */ jsx(IndexTable.Cell, {
      children: editingId === id ? /* @__PURE__ */ jsx(Select, {
        label: "Tier",
        labelHidden: true,
        options: tiers.map((t) => ({
          label: t,
          value: t
        })),
        value: editTier,
        onChange: setEditTier
      }) : tier
    }), /* @__PURE__ */ jsx(IndexTable.Cell, {
      children: birthday
    }), /* @__PURE__ */ jsx(IndexTable.Cell, {
      children: updated
    }), /* @__PURE__ */ jsx(IndexTable.Cell, {
      children: editingId === id ? /* @__PURE__ */ jsxs(InlineStack, {
        gap: "200",
        children: [/* @__PURE__ */ jsx(Button, {
          size: "slim",
          onClick: () => {
            const fd = new FormData();
            fd.append("intent", "update");
            fd.append("id", id);
            fd.append("points", editPoints);
            fd.append("lifetimePoints", editLifetimePoints);
            fd.append("tier", editTier);
            submit(fd, {
              method: "post"
            });
            setEditingId(null);
          },
          children: "Save"
        }), /* @__PURE__ */ jsx(Button, {
          size: "slim",
          variant: "plain",
          onClick: () => setEditingId(null),
          children: "Cancel"
        })]
      }) : /* @__PURE__ */ jsx(Button, {
        size: "slim",
        variant: "plain",
        onClick: () => {
          setEditingId(id);
          setEditPoints(String(points));
          setEditLifetimePoints(String(lifetimePoints || 0));
          setEditTier(tier);
        },
        children: "Edit"
      })
    })]
  }, id));
  return /* @__PURE__ */ jsx(Page, {
    title: "Customers",
    primaryAction: /* @__PURE__ */ jsxs(InlineStack, {
      gap: "200",
      children: [/* @__PURE__ */ jsx(Button, {
        variant: "primary",
        loading: navigation.state === "submitting",
        onClick: () => {
          const fd = new FormData();
          fd.append("intent", "import_all");
          submit(fd, {
            method: "post"
          });
        },
        children: "Import"
      }), /* @__PURE__ */ jsx(Button, {
        onClick: () => {
          const headers2 = ["id", "name", "email", "points", "tier", "updated"];
          const rows = customers.map((c) => [c.id, c.name, c.email, c.points, c.tier, c.updated].map((v) => String(v).replace(/\"/g, '"')).join(","));
          const csv = [headers2.join(","), ...rows].join("\n");
          const blob = new Blob([csv], {
            type: "text/csv;charset=utf-8;"
          });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "customers.csv";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        },
        children: "Export"
      })]
    }),
    children: /* @__PURE__ */ jsxs(BlockStack, {
      gap: "500",
      children: [/* @__PURE__ */ jsx(Card, {
        children: /* @__PURE__ */ jsxs(BlockStack, {
          gap: "400",
          children: [/* @__PURE__ */ jsxs(InlineStack, {
            align: "space-between",
            children: [/* @__PURE__ */ jsxs(Text, {
              as: "h2",
              variant: "bodyMd",
              fontWeight: "medium",
              children: ["2/6 Steps ", /* @__PURE__ */ jsx("strong", {
                children: "Set up points program"
              })]
            }), /* @__PURE__ */ jsxs(InlineStack, {
              gap: "200",
              children: [/* @__PURE__ */ jsx(Button, {
                size: "slim",
                children: "Skip"
              }), /* @__PURE__ */ jsx(Button, {
                variant: "primary",
                size: "slim",
                children: "Next"
              })]
            })]
          }), /* @__PURE__ */ jsx(ProgressBar, {
            progress: 33,
            size: "small",
            tone: "highlight"
          })]
        })
      }), /* @__PURE__ */ jsx(Layout, {
        children: /* @__PURE__ */ jsx(Layout.Section, {
          children: /* @__PURE__ */ jsxs(Card, {
            padding: "0",
            children: [/* @__PURE__ */ jsx(Box, {
              padding: "400",
              children: /* @__PURE__ */ jsx(TextField, {
                label: "Search customers",
                labelHidden: true,
                value: queryValue,
                onChange: setQueryValue,
                autoComplete: "off",
                prefix: /* @__PURE__ */ jsx(SearchIcon, {}),
                placeholder: "Search"
              })
            }), /* @__PURE__ */ jsx(IndexTable, {
              resourceName,
              itemCount: customers.length,
              selectedItemsCount: allResourcesSelected ? "All" : selectedResources.length,
              onSelectionChange: handleSelectionChange,
              headings: [{
                title: "Name"
              }, {
                title: "Email"
              }, {
                title: "Point"
              }, {
                title: "Tier"
              }, {
                title: "Birthday"
              }, {
                title: "Updated"
              }, {
                title: "Actions"
              }],
              children: rowMarkup
            })]
          })
        })
      })]
    })
  });
});
const route20 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$2,
  default: app_customers,
  loader: loader$3
}, Symbol.toStringTag, { value: "Module" }));
async function loader$2({
  request
}) {
  const {
    session
  } = await authenticate.admin(request);
  const {
    shop
  } = session;
  const settings = await prisma.referralSetting.findUnique({
    where: {
      shop
    }
  });
  return data({
    settings
  });
}
async function action$1({
  request
}) {
  const {
    session
  } = await authenticate.admin(request);
  const {
    shop
  } = session;
  const formData = await request.formData();
  const status = formData.get("status");
  const accountStatus = formData.get("accountStatus");
  const friendReward = formData.get("friendReward");
  const referrerReward = formData.get("referrerReward");
  const shareFacebook = formData.get("shareFacebook") === "true";
  const shareTwitter = formData.get("shareTwitter") === "true";
  const shareEmail = formData.get("shareEmail") === "true";
  const emailSubject = formData.get("emailSubject");
  const shareMessage = formData.get("shareMessage");
  await prisma.referralSetting.upsert({
    where: {
      shop
    },
    update: {
      status,
      accountStatus,
      friendReward: friendReward || null,
      referrerReward: referrerReward || null,
      shareFacebook,
      shareTwitter,
      shareEmail,
      emailSubject,
      shareMessage
    },
    create: {
      shop,
      status,
      accountStatus,
      friendReward: friendReward || null,
      referrerReward: referrerReward || null,
      shareFacebook,
      shareTwitter,
      shareEmail,
      emailSubject,
      shareMessage
    }
  });
  return data({
    success: true
  });
}
const app_referrals = UNSAFE_withComponentProps(function Referrals() {
  const {
    settings
  } = useLoaderData();
  const submit = useSubmit();
  const navigation = useNavigation();
  const isLoading = navigation.state === "submitting";
  const [status, setStatus] = useState((settings == null ? void 0 : settings.status) || "disabled");
  const [accountStatus, setAccountStatus] = useState((settings == null ? void 0 : settings.accountStatus) || "without_account");
  const [friendReward, setFriendReward] = useState((settings == null ? void 0 : settings.friendReward) ? JSON.parse(settings.friendReward) : null);
  const [referrerReward, setReferrerReward] = useState((settings == null ? void 0 : settings.referrerReward) ? JSON.parse(settings.referrerReward) : null);
  const [facebook, setFacebook] = useState((settings == null ? void 0 : settings.shareFacebook) || false);
  const [twitter, setTwitter] = useState((settings == null ? void 0 : settings.shareTwitter) || false);
  const [email, setEmail] = useState((settings == null ? void 0 : settings.shareEmail) || false);
  const [emailSubject, setEmailSubject] = useState((settings == null ? void 0 : settings.emailSubject) || "");
  const [shareMessage, setShareMessage] = useState((settings == null ? void 0 : settings.shareMessage) || "");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRewardTarget, setEditingRewardTarget] = useState(null);
  const [currentRewardType, setCurrentRewardType] = useState("AMOUNT_DISCOUNT");
  const [currentRewardValue, setCurrentRewardValue] = useState({});
  const handleAddReward = (target) => {
    setEditingRewardTarget(target);
    setCurrentRewardType("AMOUNT_DISCOUNT");
    setCurrentRewardValue({
      method: "ONE_TIME",
      expiryType: "NEVER",
      minOrderType: "NONE",
      combineProduct: false,
      combineOrder: false,
      combineShipping: false,
      appliesTo: "ALL"
    });
    setIsModalOpen(true);
  };
  const handleEditReward = (target, type) => {
    setEditingRewardTarget(target);
    setCurrentRewardType(type);
    const existingReward = target === "FRIEND" ? friendReward : referrerReward;
    if (existingReward && existingReward.type === type) {
      setCurrentRewardValue(existingReward.value);
    } else {
      setCurrentRewardValue({
        method: "ONE_TIME",
        expiryType: "NEVER",
        minOrderType: "NONE",
        combineProduct: false,
        combineOrder: false,
        combineShipping: false,
        appliesTo: "ALL"
      });
    }
    setIsModalOpen(true);
  };
  const handleSaveReward = () => {
    const reward = {
      type: currentRewardType,
      value: currentRewardValue
    };
    if (editingRewardTarget === "FRIEND") {
      setFriendReward(reward);
    } else {
      setReferrerReward(reward);
    }
    setIsModalOpen(false);
  };
  const handleRemoveReward = (target) => {
    if (target === "FRIEND") setFriendReward(null);
    else setReferrerReward(null);
  };
  const handleSave = () => {
    const formData = new FormData();
    formData.append("status", status);
    formData.append("accountStatus", accountStatus);
    formData.append("friendReward", friendReward ? JSON.stringify(friendReward) : "");
    formData.append("referrerReward", referrerReward ? JSON.stringify(referrerReward) : "");
    formData.append("shareFacebook", facebook.toString());
    formData.append("shareTwitter", twitter.toString());
    formData.append("shareEmail", email.toString());
    formData.append("emailSubject", emailSubject);
    formData.append("shareMessage", shareMessage);
    submit(formData, {
      method: "post"
    });
  };
  const renderRewardForm = () => {
    switch (currentRewardType) {
      case "AMOUNT_DISCOUNT":
      case "PERCENTAGE_OFF":
        const isPercentage = currentRewardType === "PERCENTAGE_OFF";
        return /* @__PURE__ */ jsxs(BlockStack, {
          gap: "400",
          children: [/* @__PURE__ */ jsx(Text, {
            as: "h3",
            variant: "headingSm",
            children: "Method"
          }), /* @__PURE__ */ jsxs(BlockStack, {
            gap: "200",
            children: [/* @__PURE__ */ jsx(RadioButton, {
              label: "One-time discount code",
              checked: currentRewardValue.method === "ONE_TIME",
              id: "method_one_time",
              name: "method",
              onChange: () => setCurrentRewardValue({
                ...currentRewardValue,
                method: "ONE_TIME"
              })
            }), /* @__PURE__ */ jsx(RadioButton, {
              label: "Automatic discount",
              checked: currentRewardValue.method === "AUTOMATIC",
              id: "method_automatic",
              name: "method",
              onChange: () => setCurrentRewardValue({
                ...currentRewardValue,
                method: "AUTOMATIC"
              })
            })]
          }), currentRewardValue.method === "AUTOMATIC" && /* @__PURE__ */ jsx(TextField, {
            label: "Automatic discount title",
            value: currentRewardValue.title,
            onChange: (val) => setCurrentRewardValue({
              ...currentRewardValue,
              title: val
            }),
            autoComplete: "off"
          }), !isPercentage && currentRewardValue.method === "ONE_TIME" && /* @__PURE__ */ jsx(TextField, {
            label: "Name",
            value: currentRewardValue.name,
            onChange: (val) => setCurrentRewardValue({
              ...currentRewardValue,
              name: val
            }),
            autoComplete: "off"
          }), /* @__PURE__ */ jsx(TextField, {
            label: isPercentage ? "Percentage" : "Customer gets X discount",
            type: "number",
            value: isPercentage ? currentRewardValue.percentage : currentRewardValue.amount,
            onChange: (val) => {
              if (isPercentage) setCurrentRewardValue({
                ...currentRewardValue,
                percentage: val
              });
              else setCurrentRewardValue({
                ...currentRewardValue,
                amount: val
              });
            },
            autoComplete: "off",
            prefix: !isPercentage ? "$" : void 0,
            suffix: isPercentage ? "%" : void 0
          }), /* @__PURE__ */ jsx(Text, {
            as: "p",
            variant: "bodyMd",
            children: "Visible on storefront"
          }), /* @__PURE__ */ jsx(Text, {
            as: "h3",
            variant: "headingSm",
            children: "Minimum order value"
          }), /* @__PURE__ */ jsxs(BlockStack, {
            gap: "200",
            children: [/* @__PURE__ */ jsx(RadioButton, {
              label: "None",
              checked: currentRewardValue.minOrderType === "NONE",
              id: "min_order_none",
              name: "minOrderType",
              onChange: () => setCurrentRewardValue({
                ...currentRewardValue,
                minOrderType: "NONE",
                minOrderAmount: ""
              })
            }), /* @__PURE__ */ jsx(RadioButton, {
              label: "Set minimum amount",
              checked: currentRewardValue.minOrderType === "SET_AMOUNT",
              id: "min_order_amount",
              name: "minOrderType",
              onChange: () => setCurrentRewardValue({
                ...currentRewardValue,
                minOrderType: "SET_AMOUNT"
              })
            }), currentRewardValue.minOrderType === "SET_AMOUNT" && /* @__PURE__ */ jsx(TextField, {
              label: "Minimum Amount",
              labelHidden: true,
              type: "number",
              value: currentRewardValue.minOrderAmount,
              onChange: (val) => setCurrentRewardValue({
                ...currentRewardValue,
                minOrderAmount: val
              }),
              autoComplete: "off",
              prefix: "$"
            })]
          }), currentRewardValue.method === "ONE_TIME" && /* @__PURE__ */ jsxs(Fragment, {
            children: [/* @__PURE__ */ jsx(Text, {
              as: "h3",
              variant: "headingSm",
              children: "Reward expiry"
            }), /* @__PURE__ */ jsxs(BlockStack, {
              gap: "200",
              children: [/* @__PURE__ */ jsx(RadioButton, {
                label: "Never expire",
                checked: currentRewardValue.expiryType === "NEVER",
                id: "expiry_never",
                name: "expiryType",
                onChange: () => setCurrentRewardValue({
                  ...currentRewardValue,
                  expiryType: "NEVER",
                  expiryDays: ""
                })
              }), /* @__PURE__ */ jsx(RadioButton, {
                label: "Expire after X days",
                checked: currentRewardValue.expiryType === "DAYS",
                id: "expiry_days",
                name: "expiryType",
                onChange: () => setCurrentRewardValue({
                  ...currentRewardValue,
                  expiryType: "DAYS"
                })
              }), currentRewardValue.expiryType === "DAYS" && /* @__PURE__ */ jsx(TextField, {
                label: "Days",
                labelHidden: true,
                type: "number",
                value: currentRewardValue.expiryDays,
                onChange: (val) => setCurrentRewardValue({
                  ...currentRewardValue,
                  expiryDays: val
                }),
                autoComplete: "off",
                suffix: "days"
              })]
            })]
          }), /* @__PURE__ */ jsx(Text, {
            as: "h3",
            variant: "headingSm",
            children: "Combine with other discounts"
          }), /* @__PURE__ */ jsxs(BlockStack, {
            gap: "200",
            children: [/* @__PURE__ */ jsx(Checkbox, {
              label: "Product discount",
              checked: currentRewardValue.combineProduct,
              onChange: (newChecked) => setCurrentRewardValue({
                ...currentRewardValue,
                combineProduct: newChecked
              })
            }), /* @__PURE__ */ jsx(Checkbox, {
              label: "Order discount",
              checked: currentRewardValue.combineOrder,
              onChange: (newChecked) => setCurrentRewardValue({
                ...currentRewardValue,
                combineOrder: newChecked
              })
            }), /* @__PURE__ */ jsx(Checkbox, {
              label: "Free shipping",
              checked: currentRewardValue.combineShipping,
              onChange: (newChecked) => setCurrentRewardValue({
                ...currentRewardValue,
                combineShipping: newChecked
              })
            })]
          }), currentRewardValue.method === "AUTOMATIC" && /* @__PURE__ */ jsxs(Fragment, {
            children: [/* @__PURE__ */ jsx(Text, {
              as: "h3",
              variant: "headingSm",
              children: "Applied to"
            }), /* @__PURE__ */ jsxs(BlockStack, {
              gap: "200",
              children: [/* @__PURE__ */ jsx(RadioButton, {
                label: "All Products",
                checked: currentRewardValue.appliesTo === "ALL",
                id: "applies_all",
                name: "appliesTo",
                onChange: () => setCurrentRewardValue({
                  ...currentRewardValue,
                  appliesTo: "ALL"
                })
              }), /* @__PURE__ */ jsx(RadioButton, {
                label: "Specific collections",
                checked: currentRewardValue.appliesTo === "COLLECTIONS",
                id: "applies_collections",
                name: "appliesTo",
                onChange: () => setCurrentRewardValue({
                  ...currentRewardValue,
                  appliesTo: "COLLECTIONS"
                })
              })]
            })]
          })]
        });
      case "FREE_SHIPPING":
        return /* @__PURE__ */ jsx(TextField, {
          label: "Maximum Shipping Amount (Optional)",
          type: "number",
          value: currentRewardValue.maxAmount,
          onChange: (val) => setCurrentRewardValue({
            ...currentRewardValue,
            maxAmount: val
          }),
          autoComplete: "off",
          prefix: "$",
          helpText: "Leave blank for unlimited"
        });
      case "BONUS_POINTS":
        return /* @__PURE__ */ jsx(TextField, {
          label: "Points Amount",
          type: "number",
          value: currentRewardValue.points,
          onChange: (val) => setCurrentRewardValue({
            ...currentRewardValue,
            points: val
          }),
          autoComplete: "off"
        });
      default:
        return null;
    }
  };
  const getRewardSummary = (reward) => {
    if (!reward) return "";
    const val = reward.value;
    switch (reward.type) {
      case "AMOUNT_DISCOUNT":
        return `$${val.amount} off (${val.method === "ONE_TIME" ? "One-time" : "Automatic"})`;
      case "PERCENTAGE_OFF":
        return `${val.percentage}% off (${val.method === "ONE_TIME" ? "One-time" : "Automatic"})`;
      case "FREE_SHIPPING":
        return `Free Shipping ${val.maxAmount ? `(up to $${val.maxAmount})` : ""}`;
      case "BONUS_POINTS":
        return `${val.points} Bonus Points`;
      default:
        return reward.type;
    }
  };
  return /* @__PURE__ */ jsxs(Page, {
    title: "Referrals",
    primaryAction: {
      content: "Save",
      onAction: handleSave,
      loading: isLoading
    },
    children: [/* @__PURE__ */ jsxs(BlockStack, {
      gap: "500",
      children: [/* @__PURE__ */ jsx(Card, {
        children: /* @__PURE__ */ jsxs(BlockStack, {
          gap: "400",
          children: [/* @__PURE__ */ jsxs(InlineStack, {
            align: "space-between",
            children: [/* @__PURE__ */ jsxs(Text, {
              as: "h2",
              variant: "bodyMd",
              fontWeight: "medium",
              children: ["2/6 Steps ", /* @__PURE__ */ jsx("strong", {
                children: "Set up points program"
              })]
            }), /* @__PURE__ */ jsxs(InlineStack, {
              gap: "200",
              children: [/* @__PURE__ */ jsx(Button, {
                size: "slim",
                children: "Skip"
              }), /* @__PURE__ */ jsx(Button, {
                variant: "primary",
                size: "slim",
                tone: "critical",
                children: "Next"
              })]
            })]
          }), /* @__PURE__ */ jsx(ProgressBar, {
            progress: 33,
            size: "small",
            tone: "highlight"
          })]
        })
      }), /* @__PURE__ */ jsxs(Layout, {
        children: [/* @__PURE__ */ jsx(Layout.Section, {
          children: /* @__PURE__ */ jsxs(BlockStack, {
            gap: "500",
            children: [/* @__PURE__ */ jsx(Card, {
              children: /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                align: "center",
                children: [/* @__PURE__ */ jsx(Text, {
                  as: "h3",
                  variant: "headingSm",
                  children: "Referred friend reward"
                }), /* @__PURE__ */ jsx(Box, {
                  paddingBlockStart: "400",
                  paddingBlockEnd: "400",
                  width: "100%",
                  children: friendReward ? /* @__PURE__ */ jsx(BlockStack, {
                    gap: "400",
                    align: "center",
                    inlineAlign: "center",
                    children: /* @__PURE__ */ jsx(Box, {
                      background: "bg-surface-secondary",
                      padding: "400",
                      borderRadius: "200",
                      width: "100%",
                      children: /* @__PURE__ */ jsxs(InlineStack, {
                        align: "space-between",
                        blockAlign: "center",
                        children: [/* @__PURE__ */ jsxs(BlockStack, {
                          gap: "100",
                          children: [/* @__PURE__ */ jsx(Text, {
                            as: "span",
                            fontWeight: "bold",
                            children: friendReward.type.replace(/_/g, " ")
                          }), /* @__PURE__ */ jsx(Text, {
                            as: "span",
                            variant: "bodySm",
                            tone: "subdued",
                            children: getRewardSummary(friendReward)
                          })]
                        }), /* @__PURE__ */ jsxs(InlineStack, {
                          gap: "200",
                          children: [/* @__PURE__ */ jsx(Button, {
                            icon: EditIcon,
                            variant: "plain",
                            onClick: () => handleEditReward("FRIEND", friendReward.type),
                            accessibilityLabel: "Edit reward"
                          }), /* @__PURE__ */ jsx(Button, {
                            icon: DeleteIcon,
                            variant: "plain",
                            tone: "critical",
                            onClick: () => handleRemoveReward("FRIEND"),
                            accessibilityLabel: "Remove reward"
                          })]
                        })]
                      })
                    })
                  }) : /* @__PURE__ */ jsxs(BlockStack, {
                    gap: "400",
                    align: "center",
                    inlineAlign: "center",
                    children: [/* @__PURE__ */ jsxs(BlockStack, {
                      gap: "200",
                      align: "center",
                      inlineAlign: "center",
                      children: [/* @__PURE__ */ jsx(Text, {
                        as: "h3",
                        variant: "headingSm",
                        fontWeight: "bold",
                        children: "Add referred friend reward"
                      }), /* @__PURE__ */ jsx(Text, {
                        as: "p",
                        variant: "bodyMd",
                        tone: "subdued",
                        alignment: "center",
                        children: "Set a reward for the referred friend which they'll get by using a referral link"
                      })]
                    }), /* @__PURE__ */ jsx(Button, {
                      onClick: () => handleAddReward("FRIEND"),
                      variant: "primary",
                      tone: "critical",
                      children: "Add reward"
                    })]
                  })
                })]
              })
            }), /* @__PURE__ */ jsx(Card, {
              children: /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                align: "center",
                children: [/* @__PURE__ */ jsx(Text, {
                  as: "h3",
                  variant: "headingSm",
                  children: "Referrer reward"
                }), /* @__PURE__ */ jsx(Box, {
                  paddingBlockStart: "400",
                  paddingBlockEnd: "400",
                  width: "100%",
                  children: referrerReward ? /* @__PURE__ */ jsx(BlockStack, {
                    gap: "400",
                    align: "center",
                    inlineAlign: "center",
                    children: /* @__PURE__ */ jsx(Box, {
                      background: "bg-surface-secondary",
                      padding: "400",
                      borderRadius: "200",
                      width: "100%",
                      children: /* @__PURE__ */ jsxs(InlineStack, {
                        align: "space-between",
                        blockAlign: "center",
                        children: [/* @__PURE__ */ jsxs(BlockStack, {
                          gap: "100",
                          children: [/* @__PURE__ */ jsx(Text, {
                            as: "span",
                            fontWeight: "bold",
                            children: referrerReward.type.replace(/_/g, " ")
                          }), /* @__PURE__ */ jsx(Text, {
                            as: "span",
                            variant: "bodySm",
                            tone: "subdued",
                            children: getRewardSummary(referrerReward)
                          })]
                        }), /* @__PURE__ */ jsxs(InlineStack, {
                          gap: "200",
                          children: [/* @__PURE__ */ jsx(Button, {
                            icon: EditIcon,
                            variant: "plain",
                            onClick: () => handleEditReward("REFERRER", referrerReward.type),
                            accessibilityLabel: "Edit reward"
                          }), /* @__PURE__ */ jsx(Button, {
                            icon: DeleteIcon,
                            variant: "plain",
                            tone: "critical",
                            onClick: () => handleRemoveReward("REFERRER"),
                            accessibilityLabel: "Remove reward"
                          })]
                        })]
                      })
                    })
                  }) : /* @__PURE__ */ jsxs(BlockStack, {
                    gap: "400",
                    align: "center",
                    inlineAlign: "center",
                    children: [/* @__PURE__ */ jsx(Text, {
                      as: "p",
                      variant: "bodyMd",
                      tone: "subdued",
                      alignment: "center",
                      children: "Set a reward the customer will get once they successfully refer a friend"
                    }), /* @__PURE__ */ jsx(Button, {
                      onClick: () => handleAddReward("REFERRER"),
                      variant: "primary",
                      tone: "critical",
                      children: "Add reward"
                    })]
                  })
                })]
              })
            })]
          })
        }), /* @__PURE__ */ jsx(Layout.Section, {
          variant: "oneThird",
          children: /* @__PURE__ */ jsxs(BlockStack, {
            gap: "500",
            children: [/* @__PURE__ */ jsx(Card, {
              children: /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                children: [/* @__PURE__ */ jsx(Text, {
                  as: "h3",
                  variant: "headingSm",
                  children: "Status"
                }), /* @__PURE__ */ jsx(Select, {
                  label: "Status",
                  labelHidden: true,
                  options: [{
                    label: "Disabled",
                    value: "disabled"
                  }, {
                    label: "Enabled",
                    value: "enabled"
                  }],
                  value: status,
                  onChange: setStatus
                })]
              })
            }), /* @__PURE__ */ jsx(Card, {
              children: /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                children: [/* @__PURE__ */ jsx(Text, {
                  as: "h3",
                  variant: "headingSm",
                  children: "Referral customer account status"
                }), /* @__PURE__ */ jsx(Text, {
                  as: "p",
                  variant: "bodyMd",
                  tone: "subdued",
                  children: "Referred friend can claim reward:"
                }), /* @__PURE__ */ jsxs(BlockStack, {
                  gap: "200",
                  children: [/* @__PURE__ */ jsx(RadioButton, {
                    label: "Without creating an account",
                    checked: accountStatus === "without_account",
                    id: "without_account",
                    name: "accountStatus",
                    onChange: () => setAccountStatus("without_account")
                  }), /* @__PURE__ */ jsx(RadioButton, {
                    label: "With creating an account",
                    checked: accountStatus === "with_account",
                    id: "with_account",
                    name: "accountStatus",
                    onChange: () => setAccountStatus("with_account")
                  })]
                })]
              })
            }), /* @__PURE__ */ jsx(Card, {
              children: /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                children: [/* @__PURE__ */ jsx(Text, {
                  as: "h3",
                  variant: "headingSm",
                  children: "Social sharing options"
                }), /* @__PURE__ */ jsx(Text, {
                  as: "p",
                  variant: "bodyMd",
                  tone: "subdued",
                  children: "Let customers share their referral link on social media"
                }), /* @__PURE__ */ jsxs(BlockStack, {
                  gap: "200",
                  children: [/* @__PURE__ */ jsx(Checkbox, {
                    label: "Facebook",
                    checked: facebook,
                    onChange: setFacebook
                  }), /* @__PURE__ */ jsx(Checkbox, {
                    label: "Twitter",
                    checked: twitter,
                    onChange: setTwitter
                  }), /* @__PURE__ */ jsx(Checkbox, {
                    label: "Email",
                    checked: email,
                    onChange: setEmail
                  }), email && /* @__PURE__ */ jsx(TextField, {
                    label: "Subject (used only for Email)",
                    value: emailSubject,
                    onChange: setEmailSubject,
                    autoComplete: "off"
                  }), /* @__PURE__ */ jsx(TextField, {
                    label: "Message",
                    value: shareMessage,
                    onChange: setShareMessage,
                    multiline: 4,
                    autoComplete: "off"
                  })]
                })]
              })
            })]
          })
        })]
      })]
    }), /* @__PURE__ */ jsx(Modal, {
      open: isModalOpen,
      onClose: () => setIsModalOpen(false),
      title: "Add Reward",
      primaryAction: {
        content: "Save",
        onAction: handleSaveReward
      },
      secondaryActions: [{
        content: "Cancel",
        onAction: () => setIsModalOpen(false)
      }],
      children: /* @__PURE__ */ jsx(Modal.Section, {
        children: /* @__PURE__ */ jsxs(BlockStack, {
          gap: "400",
          children: [/* @__PURE__ */ jsx(Select, {
            label: "Reward Type",
            options: [{
              label: "Amount Discount",
              value: "AMOUNT_DISCOUNT"
            }, {
              label: "% Off Discount",
              value: "PERCENTAGE_OFF"
            }, {
              label: "Free Shipping",
              value: "FREE_SHIPPING"
            }, {
              label: "Bonus Points",
              value: "BONUS_POINTS"
            }],
            value: currentRewardType,
            onChange: (val) => {
              setCurrentRewardType(val);
              setCurrentRewardValue({
                method: "ONE_TIME",
                expiryType: "NEVER",
                minOrderType: "NONE",
                combineProduct: false,
                combineOrder: false,
                combineShipping: false,
                appliesTo: "ALL"
              });
            }
          }), /* @__PURE__ */ jsx(Divider, {}), renderRewardForm()]
        })
      })
    })]
  });
});
const route21 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$1,
  default: app_referrals,
  loader: loader$2
}, Symbol.toStringTag, { value: "Module" }));
const loader$1 = async ({
  request
}) => {
  const {
    admin,
    session
  } = await authenticate.admin(request);
  const shop = session.shop;
  const response = await admin.graphql(`
    #graphql
    query {
      shopLocales {
        locale
        name
        primary
        published
      }
    }
  `);
  const data2 = await response.json();
  const shopLocales = data2.data.shopLocales || [];
  const programSetting = await prisma.programSetting.findUnique({
    where: {
      shop
    }
  });
  const basePointsName = (programSetting == null ? void 0 : programSetting.pointsName) || "point";
  const waysToEarn = (programSetting == null ? void 0 : programSetting.waysToEarn) ? JSON.parse(programSetting.waysToEarn) : [];
  const waysToRedeem = (programSetting == null ? void 0 : programSetting.waysToRedeem) ? JSON.parse(programSetting.waysToRedeem) : [];
  const vipTiers = await prisma.vipTier.findMany({
    where: {
      shop
    },
    orderBy: {
      entryPoints: "asc"
    },
    include: {
      benefits: true
    }
  });
  const translations2 = await prisma.translation.findMany({
    where: {
      shop
    }
  });
  return {
    shopLocales,
    basePointsName,
    waysToEarn,
    waysToRedeem,
    vipTiers,
    translations: translations2
  };
};
const action = async ({
  request
}) => {
  const {
    session
  } = await authenticate.admin(request);
  const shop = session.shop;
  const formData = await request.formData();
  const locale = formData.get("locale");
  const payloadStr = formData.get("payload");
  if (locale && payloadStr) {
    const payload = JSON.parse(payloadStr);
    const operations = Object.entries(payload).map(([key, value]) => {
      if (typeof value === "string") {
        return prisma.translation.upsert({
          where: {
            shop_locale_key: {
              shop,
              locale,
              key
            }
          },
          update: {
            value
          },
          create: {
            shop,
            locale,
            key,
            value
          }
        });
      }
      return null;
    }).filter(Boolean);
    await Promise.all(operations);
  }
  return {
    success: true
  };
};
const app_translate = UNSAFE_withComponentProps(function TranslateRules() {
  var _a2;
  const {
    shopLocales,
    basePointsName,
    waysToEarn,
    waysToRedeem,
    vipTiers,
    translations: translations2
  } = useLoaderData();
  const submit = useSubmit();
  const navigation = useNavigation();
  const navigate = useNavigate();
  const isSaving = navigation.state === "submitting";
  const defaultLocale = ((_a2 = shopLocales.find((l) => l.primary)) == null ? void 0 : _a2.locale) || "en";
  const [selectedLocale, setSelectedLocale] = useState(defaultLocale);
  const selectedLocaleData = shopLocales.find((l) => l.locale === selectedLocale);
  const isPrimary = selectedLocaleData == null ? void 0 : selectedLocaleData.primary;
  const [formValues, setFormValues] = useState({});
  useEffect(() => {
    const initialValues = {};
    translations2.forEach((t) => {
      if (t.locale === selectedLocale) {
        initialValues[t.key] = t.value;
      }
    });
    setFormValues(initialValues);
  }, [selectedLocale, translations2]);
  const handleLocaleChange = useCallback((value) => {
    setSelectedLocale(value);
  }, []);
  const handleChange = (key, value) => {
    setFormValues((prev) => ({
      ...prev,
      [key]: value
    }));
  };
  const handleSave = () => {
    submit({
      locale: selectedLocale,
      payload: JSON.stringify(formValues)
    }, {
      method: "post"
    });
  };
  const getVal = (key) => formValues[key] || "";
  return /* @__PURE__ */ jsx(Page, {
    title: "Translate rules & benefits",
    backAction: {
      content: "Customize storefront",
      onAction: () => navigate("/app/customize_storefront")
    },
    primaryAction: {
      content: "Save",
      onAction: handleSave,
      loading: isSaving
    },
    children: /* @__PURE__ */ jsx(Layout, {
      children: /* @__PURE__ */ jsx(Layout.Section, {
        children: /* @__PURE__ */ jsxs(BlockStack, {
          gap: "500",
          children: [/* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "400",
              children: [/* @__PURE__ */ jsx(Select, {
                label: "Language",
                options: shopLocales.map((l) => ({
                  label: `${l.name} ${l.primary ? "(Default)" : ""}`,
                  value: l.locale
                })),
                value: selectedLocale,
                onChange: handleLocaleChange
              }), isPrimary && /* @__PURE__ */ jsx(Banner, {
                tone: "info",
                children: /* @__PURE__ */ jsx("p", {
                  children: "You're editing the default language."
                })
              })]
            })
          }), /* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "400",
              children: [/* @__PURE__ */ jsx(Text, {
                as: "h3",
                variant: "headingMd",
                children: "Points program"
              }), /* @__PURE__ */ jsxs(FormLayout, {
                children: [/* @__PURE__ */ jsx(TextField, {
                  label: "Points name (singular)",
                  value: getVal("pointsNameSingular"),
                  onChange: (val) => handleChange("pointsNameSingular", val),
                  autoComplete: "off",
                  placeholder: isPrimary ? basePointsName : `e.g. ${basePointsName}`
                }), /* @__PURE__ */ jsx(TextField, {
                  label: "Points name (plural)",
                  value: getVal("pointsNamePlural"),
                  onChange: (val) => handleChange("pointsNamePlural", val),
                  autoComplete: "off",
                  placeholder: isPrimary ? `${basePointsName}s` : `e.g. ${basePointsName}s`
                })]
              })]
            })
          }), waysToEarn.length > 0 && /* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "400",
              children: [/* @__PURE__ */ jsx(Text, {
                as: "h3",
                variant: "headingMd",
                children: "Ways to earn points"
              }), /* @__PURE__ */ jsx(FormLayout, {
                children: waysToEarn.map((rule) => /* @__PURE__ */ jsx(TextField, {
                  label: `${rule.title} - Earning rule title`,
                  value: getVal(`earnRule_${rule.type}`),
                  onChange: (val) => handleChange(`earnRule_${rule.type}`, val),
                  autoComplete: "off",
                  placeholder: isPrimary ? rule.title : `e.g. ${rule.title}`
                }, `earnRule_${rule.type}`))
              })]
            })
          }), waysToRedeem.length > 0 && /* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "400",
              children: [/* @__PURE__ */ jsx(Text, {
                as: "h3",
                variant: "headingMd",
                children: "Ways to redeem points"
              }), /* @__PURE__ */ jsx(FormLayout, {
                children: waysToRedeem.map((rule) => /* @__PURE__ */ jsx(TextField, {
                  label: `${rule.title} - Reward title`,
                  value: getVal(`redeemRule_${rule.id}`),
                  onChange: (val) => handleChange(`redeemRule_${rule.id}`, val),
                  autoComplete: "off",
                  placeholder: isPrimary ? rule.title : `e.g. ${rule.title}`
                }, `redeemRule_${rule.id}`))
              })]
            })
          }), vipTiers.length > 0 && /* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "400",
              children: [/* @__PURE__ */ jsx(Text, {
                as: "h3",
                variant: "headingMd",
                children: "VIP tiers"
              }), /* @__PURE__ */ jsx(Text, {
                as: "h4",
                variant: "headingSm",
                children: "VIP tier names"
              }), /* @__PURE__ */ jsx(FormLayout, {
                children: vipTiers.map((tier, index2) => /* @__PURE__ */ jsx(TextField, {
                  label: `Level ${index2} - ${tier.name}`,
                  value: getVal(`vipTier_${tier.id}_name`),
                  onChange: (val) => handleChange(`vipTier_${tier.id}_name`, val),
                  autoComplete: "off",
                  placeholder: isPrimary ? tier.name : `e.g. ${tier.name}`
                }, `vipTier_${tier.id}_name`))
              }), /* @__PURE__ */ jsx(Divider, {}), /* @__PURE__ */ jsx(Text, {
                as: "h4",
                variant: "headingSm",
                children: "VIP tier benefits"
              }), /* @__PURE__ */ jsx(FormLayout, {
                children: vipTiers.flatMap((tier, index2) => tier.benefits.map((b) => {
                  let title = b.type;
                  try {
                    const val = JSON.parse(b.value || "{}");
                    switch (b.type) {
                      case "AMOUNT_DISCOUNT":
                        title = `$${val.amount} off`;
                        break;
                      case "PERCENTAGE_OFF":
                        title = `${val.percentage}% off`;
                        break;
                      case "FREE_SHIPPING":
                        title = `Free Shipping`;
                        break;
                      case "PRODUCT_COLLECTION":
                        title = `Free Product`;
                        break;
                      case "BONUS_POINTS":
                        title = `${val.points} Bonus Points`;
                        break;
                    }
                  } catch (e) {
                  }
                  return /* @__PURE__ */ jsx(TextField, {
                    label: `Level ${index2} - ${title}`,
                    value: getVal(`vipBenefit_${b.id}_title`),
                    onChange: (val) => handleChange(`vipBenefit_${b.id}_title`, val),
                    autoComplete: "off",
                    placeholder: isPrimary ? title : `e.g. ${title}`
                  }, `vipBenefit_${b.id}_title`);
                }))
              })]
            })
          }), /* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "400",
              children: [/* @__PURE__ */ jsx(Text, {
                as: "h3",
                variant: "headingMd",
                children: "Referrals"
              }), /* @__PURE__ */ jsxs(FormLayout, {
                children: [/* @__PURE__ */ jsx(TextField, {
                  label: "Referrer reward title",
                  value: getVal("referralReferrerReward"),
                  onChange: (val) => handleChange("referralReferrerReward", val),
                  autoComplete: "off",
                  placeholder: isPrimary ? "Referrals" : "e.g. Referrals"
                }), /* @__PURE__ */ jsx(TextField, {
                  label: "Referred friend reward title",
                  value: getVal("referralFriendReward"),
                  onChange: (val) => handleChange("referralFriendReward", val),
                  autoComplete: "off",
                  placeholder: isPrimary ? "Referrals" : "e.g. Referrals"
                })]
              })]
            })
          })]
        })
      })
    })
  });
});
const route22 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action,
  default: app_translate,
  loader: loader$1
}, Symbol.toStringTag, { value: "Module" }));
const loader = async ({
  request
}) => {
  const {
    session
  } = await authenticate.admin(request);
  const shop = session.shop;
  const url = new URL(request.url);
  const dateRange = url.searchParams.get("dateRange") || "last30";
  let startDate = /* @__PURE__ */ new Date();
  if (dateRange === "today") {
    startDate.setHours(0, 0, 0, 0);
  } else if (dateRange === "last7") {
    startDate.setDate(startDate.getDate() - 7);
  } else if (dateRange === "last30") {
    startDate.setDate(startDate.getDate() - 30);
  } else if (dateRange === "last90") {
    startDate.setDate(startDate.getDate() - 90);
  } else if (dateRange === "last365") {
    startDate.setDate(startDate.getDate() - 365);
  }
  const totalEarned = await prisma.pointTransaction.aggregate({
    _sum: {
      amount: true
    },
    where: {
      shop,
      type: "EARN",
      createdAt: dateRange === "all" ? void 0 : {
        gte: startDate
      }
    }
  });
  const activeMembersCount = await prisma.customer.count({
    where: {
      shop,
      ordersCount: {
        gt: 0
      },
      // Using joinedAt instead of updatedAt since updatedAt is not available in the generated Prisma client yet
      joinedAt: dateRange === "all" ? void 0 : {
        gte: startDate
      }
    }
  });
  const newMembersCount = await prisma.customer.count({
    where: {
      shop,
      joinedAt: dateRange === "all" ? void 0 : {
        gte: startDate
      }
    }
  });
  let settings = await prisma.settings.findUnique({
    where: {
      shop
    }
  });
  if (!settings) {
    settings = await prisma.settings.create({
      data: {
        shop
      }
    });
  }
  const programSetting = await prisma.programSetting.findUnique({
    where: {
      shop
    }
  });
  const pointsOn = programSetting ? programSetting.waysToEarn && JSON.parse(programSetting.waysToEarn).length > 0 || programSetting.waysToRedeem && JSON.parse(programSetting.waysToRedeem).length > 0 : false;
  const vipTiersCount = await prisma.vipTier.count({
    where: {
      shop
    }
  });
  const vipOn = vipTiersCount > 0;
  const referralSetting = await prisma.referralSetting.findUnique({
    where: {
      shop
    }
  });
  const referralOn = (referralSetting == null ? void 0 : referralSetting.status) === "enabled";
  const programsData = [{
    label: "Points program",
    status: pointsOn ? "On" : "Off",
    url: "/app/additional"
  }, {
    label: "Vip tiers",
    status: vipOn ? "On" : "Off",
    url: "/app/vip_tier"
  }, {
    label: "Referrals",
    status: referralOn ? "On" : "Off",
    url: "/app/referrals"
  }];
  return {
    metrics: {
      pointsEarned: `${totalEarned._sum.amount || 0}`,
      activeMembers: `${activeMembersCount}`,
      newMembers: `${newMembersCount}`
    },
    dateRange,
    planLimit: {
      used: activeMembersCount,
      // Placeholder logic: using active members as proxy for orders/usage
      total: 150
    },
    storefrontStatus: [
      {
        label: "App embed status",
        status: settings.appEmbed ? "active" : "inactive"
      },
      {
        label: "Dedicated loyalty page",
        status: settings.dedicatedPage ? "active" : "inactive"
      },
      {
        label: "Product page: Earning points",
        status: settings.productPage ? "active" : "inactive"
      },
      {
        label: "Translate rules & benefits",
        status: "active"
      },
      // Assuming active or handled differently
      {
        label: "Orders & Profile page: Point balance",
        status: settings.customerAccounts ? "active" : "inactive"
      }
    ],
    programs: programsData
  };
};
const app__index = UNSAFE_withComponentProps(function Index() {
  const {
    metrics,
    planLimit,
    storefrontStatus,
    programs,
    dateRange
  } = useLoaderData();
  const submit = useSubmit();
  const navigate = useNavigate();
  const handleDateRangeChange = (value) => {
    submit({
      dateRange: value
    }, {
      method: "get"
    });
  };
  return /* @__PURE__ */ jsx(Page, {
    title: "Royal2026",
    children: /* @__PURE__ */ jsxs(BlockStack, {
      gap: "500",
      children: [/* @__PURE__ */ jsx(InlineStack, {
        children: /* @__PURE__ */ jsx(Select, {
          label: "Date range",
          labelHidden: true,
          options: [{
            label: "Today",
            value: "today"
          }, {
            label: "Last 7 days",
            value: "last7"
          }, {
            label: "Last 30 days",
            value: "last30"
          }, {
            label: "Last 90 days",
            value: "last90"
          }, {
            label: "Last 365 days",
            value: "last365"
          }, {
            label: "All time",
            value: "all"
          }],
          value: dateRange,
          onChange: handleDateRangeChange
        })
      }), /* @__PURE__ */ jsxs(Layout, {
        children: [/* @__PURE__ */ jsx(Layout.Section, {
          variant: "oneThird",
          children: /* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "200",
              children: [/* @__PURE__ */ jsx(Text, {
                as: "h3",
                variant: "headingSm",
                fontWeight: "medium",
                children: "Points earned"
              }), /* @__PURE__ */ jsx(Text, {
                as: "p",
                variant: "headingXl",
                children: metrics.pointsEarned
              })]
            })
          })
        }), /* @__PURE__ */ jsx(Layout.Section, {
          variant: "oneThird",
          children: /* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "200",
              children: [/* @__PURE__ */ jsx(Text, {
                as: "h3",
                variant: "headingSm",
                fontWeight: "medium",
                children: "Active members"
              }), /* @__PURE__ */ jsx(Text, {
                as: "p",
                variant: "headingXl",
                children: metrics.activeMembers
              })]
            })
          })
        }), /* @__PURE__ */ jsx(Layout.Section, {
          variant: "oneThird",
          children: /* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "200",
              children: [/* @__PURE__ */ jsx(Text, {
                as: "h3",
                variant: "headingSm",
                fontWeight: "medium",
                children: "New members"
              }), /* @__PURE__ */ jsx(Text, {
                as: "p",
                variant: "headingXl",
                children: metrics.newMembers
              })]
            })
          })
        })]
      }), /* @__PURE__ */ jsxs(Layout, {
        children: [/* @__PURE__ */ jsx(Layout.Section, {
          variant: "oneHalf",
          children: /* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "400",
              children: [/* @__PURE__ */ jsx(InlineStack, {
                align: "space-between",
                children: /* @__PURE__ */ jsx(Text, {
                  as: "h3",
                  variant: "headingSm",
                  children: "Show loyalty program on the storefront"
                })
              }), /* @__PURE__ */ jsxs(BlockStack, {
                gap: "400",
                children: [storefrontStatus.map((item, index2) => /* @__PURE__ */ jsx(Box, {
                  children: /* @__PURE__ */ jsxs(InlineStack, {
                    align: "space-between",
                    blockAlign: "center",
                    children: [/* @__PURE__ */ jsx(Text, {
                      as: "span",
                      variant: "bodyMd",
                      children: item.label
                    }), /* @__PURE__ */ jsx(Badge, {
                      tone: item.status === "inactive" ? void 0 : "info",
                      children: item.status === "inactive" ? "Inactive" : item.status
                    })]
                  })
                }, index2)), /* @__PURE__ */ jsxs(InlineStack, {
                  gap: "300",
                  children: [/* @__PURE__ */ jsx(Button, {
                    onClick: () => navigate("/app/customize_storefront"),
                    children: "Customize"
                  }), /* @__PURE__ */ jsx(Button, {
                    variant: "plain",
                    children: "Need help?"
                  })]
                })]
              })]
            })
          })
        }), /* @__PURE__ */ jsx(Layout.Section, {
          variant: "oneHalf",
          children: /* @__PURE__ */ jsx(Card, {
            children: /* @__PURE__ */ jsxs(BlockStack, {
              gap: "400",
              children: [/* @__PURE__ */ jsx(Text, {
                as: "h3",
                variant: "headingSm",
                children: "Set up your programs"
              }), /* @__PURE__ */ jsx(BlockStack, {
                gap: "400",
                children: programs.map((program, index2) => /* @__PURE__ */ jsxs("div", {
                  children: [/* @__PURE__ */ jsxs(InlineStack, {
                    align: "space-between",
                    blockAlign: "center",
                    children: [/* @__PURE__ */ jsxs(InlineStack, {
                      gap: "200",
                      children: [/* @__PURE__ */ jsx(Text, {
                        as: "span",
                        variant: "bodyMd",
                        children: program.label
                      }), /* @__PURE__ */ jsx(Badge, {
                        tone: program.status === "On" ? "success" : void 0,
                        children: program.status
                      })]
                    }), /* @__PURE__ */ jsx(Button, {
                      onClick: () => navigate(program.url),
                      children: "Set up"
                    })]
                  }), index2 < programs.length - 1 && /* @__PURE__ */ jsx(Box, {
                    paddingBlockStart: "400",
                    children: /* @__PURE__ */ jsx(Divider, {})
                  })]
                }, index2))
              })]
            })
          })
        })]
      })]
    })
  });
});
const route24 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: app__index,
  loader
}, Symbol.toStringTag, { value: "Module" }));
const serverManifest = { "entry": { "module": "/assets/entry.client-D4vA6opM.js", "imports": ["/assets/chunk-LFPYN7LY-aNzqUKFJ.js", "/assets/index-COdEg8ya.js"], "css": [] }, "routes": { "root": { "id": "root", "parentId": void 0, "path": "", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": true, "hasErrorBoundary": false, "module": "/assets/root-BzoOIRlu.js", "imports": ["/assets/chunk-LFPYN7LY-aNzqUKFJ.js", "/assets/index-COdEg8ya.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/api.customer.$customerId.birthday": { "id": "routes/api.customer.$customerId.birthday", "parentId": "root", "path": "api/customer/:customerId/birthday", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": false, "hasErrorBoundary": false, "module": "/assets/api.customer._customerId.birthday-l0sNRNKZ.js", "imports": [], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/api.customer.$customerId.points": { "id": "routes/api.customer.$customerId.points", "parentId": "root", "path": "api/customer/:customerId/points", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": false, "hasErrorBoundary": false, "module": "/assets/api.customer._customerId.points-l0sNRNKZ.js", "imports": [], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/webhooks.app.scopes_update": { "id": "routes/webhooks.app.scopes_update", "parentId": "root", "path": "webhooks/app/scopes_update", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": false, "hasErrorBoundary": false, "module": "/assets/webhooks.app.scopes_update-l0sNRNKZ.js", "imports": [], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/api.activity.$customerId": { "id": "routes/api.activity.$customerId", "parentId": "root", "path": "api/activity/:customerId", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": false, "hasErrorBoundary": false, "module": "/assets/api.activity._customerId-l0sNRNKZ.js", "imports": [], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/webhooks.app.uninstalled": { "id": "routes/webhooks.app.uninstalled", "parentId": "root", "path": "webhooks/app/uninstalled", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": false, "hasErrorBoundary": false, "module": "/assets/webhooks.app.uninstalled-l0sNRNKZ.js", "imports": [], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/api.redeem": { "id": "routes/api.redeem", "parentId": "root", "path": "api/redeem", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": false, "hasErrorBoundary": false, "module": "/assets/api.redeem-l0sNRNKZ.js", "imports": [], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/auth.login": { "id": "routes/auth.login", "parentId": "root", "path": "auth/login", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": true, "hasErrorBoundary": false, "module": "/assets/route-CU1K0VKo.js", "imports": ["/assets/chunk-LFPYN7LY-aNzqUKFJ.js", "/assets/AppProxyProvider-mr3TeswU.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/api.earn": { "id": "routes/api.earn", "parentId": "root", "path": "api/earn", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": false, "hasErrorBoundary": false, "module": "/assets/api.earn-l0sNRNKZ.js", "imports": [], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/auth.$": { "id": "routes/auth.$", "parentId": "root", "path": "auth/*", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": false, "hasErrorBoundary": false, "module": "/assets/auth._-l0sNRNKZ.js", "imports": [], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/_index": { "id": "routes/_index", "parentId": "root", "path": void 0, "index": true, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": true, "hasErrorBoundary": false, "module": "/assets/route-kDs284GS.js", "imports": ["/assets/chunk-LFPYN7LY-aNzqUKFJ.js"], "css": ["/assets/route-CNPfFM0M.css"], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/app": { "id": "routes/app", "parentId": "root", "path": "app", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": true, "hasErrorBoundary": true, "module": "/assets/app-Ft4cWu6e.js", "imports": ["/assets/chunk-LFPYN7LY-aNzqUKFJ.js", "/assets/AppProxyProvider-mr3TeswU.js", "/assets/context-285q3iCf.js", "/assets/context-FQ3VCDHc.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/app.customize_storefront": { "id": "routes/app.customize_storefront", "parentId": "routes/app", "path": "customize_storefront", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": true, "hasErrorBoundary": false, "module": "/assets/app.customize_storefront-DTZPCMx5.js", "imports": ["/assets/chunk-LFPYN7LY-aNzqUKFJ.js", "/assets/Page-Bak2VvDu.js", "/assets/Modal-BVfGg16s.js", "/assets/Banner-SQgrMKGI.js", "/assets/context-285q3iCf.js", "/assets/index-COdEg8ya.js", "/assets/context-FQ3VCDHc.js", "/assets/CSSTransition-TFnJAlww.js", "/assets/XIcon.svg-Db1GG-xU.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/app.product_earning": { "id": "routes/app.product_earning", "parentId": "routes/app", "path": "product_earning", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": true, "hasErrorBoundary": false, "module": "/assets/app.product_earning-8W6hd8XX.js", "imports": ["/assets/chunk-LFPYN7LY-aNzqUKFJ.js", "/assets/Page-Bak2VvDu.js", "/assets/Layout-BVQtIpaO.js", "/assets/Banner-SQgrMKGI.js", "/assets/Checkbox-D4J3cGmY.js", "/assets/context-285q3iCf.js", "/assets/index-COdEg8ya.js", "/assets/XIcon.svg-Db1GG-xU.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/app.vip_tier._index": { "id": "routes/app.vip_tier._index", "parentId": "routes/app", "path": "vip_tier", "index": true, "caseSensitive": void 0, "hasAction": true, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": true, "hasErrorBoundary": false, "module": "/assets/app.vip_tier._index-DcQhf3rQ.js", "imports": ["/assets/chunk-LFPYN7LY-aNzqUKFJ.js", "/assets/Page-Bak2VvDu.js", "/assets/ProgressBar-DIPmKD7o.js", "/assets/Layout-BVQtIpaO.js", "/assets/Divider-CX89IqhK.js", "/assets/Select-DC8P3icl.js", "/assets/RadioButton-CcuZQGat.js", "/assets/Checkbox-D4J3cGmY.js", "/assets/context-285q3iCf.js", "/assets/index-COdEg8ya.js", "/assets/CSSTransition-TFnJAlww.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/app.dedicated_page": { "id": "routes/app.dedicated_page", "parentId": "routes/app", "path": "dedicated_page", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": true, "hasErrorBoundary": false, "module": "/assets/app.dedicated_page-CfXsq3iE.js", "imports": ["/assets/chunk-LFPYN7LY-aNzqUKFJ.js", "/assets/Page-Bak2VvDu.js", "/assets/Layout-BVQtIpaO.js", "/assets/Select-DC8P3icl.js", "/assets/Divider-CX89IqhK.js", "/assets/context-285q3iCf.js", "/assets/index-COdEg8ya.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/app.general_style": { "id": "routes/app.general_style", "parentId": "routes/app", "path": "general_style", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": true, "hasErrorBoundary": false, "module": "/assets/app.general_style-DQqpfd-t.js", "imports": ["/assets/chunk-LFPYN7LY-aNzqUKFJ.js", "/assets/Page-Bak2VvDu.js", "/assets/Layout-BVQtIpaO.js", "/assets/XIcon.svg-Db1GG-xU.js", "/assets/Divider-CX89IqhK.js", "/assets/ColorPicker-C7dZzXJ9.js", "/assets/context-285q3iCf.js", "/assets/index-COdEg8ya.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/app.cart_loyalty": { "id": "routes/app.cart_loyalty", "parentId": "routes/app", "path": "cart_loyalty", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": true, "hasErrorBoundary": false, "module": "/assets/app.cart_loyalty-DbfQlwCq.js", "imports": ["/assets/chunk-LFPYN7LY-aNzqUKFJ.js", "/assets/Page-Bak2VvDu.js", "/assets/Layout-BVQtIpaO.js", "/assets/Checkbox-D4J3cGmY.js", "/assets/Select-DC8P3icl.js", "/assets/Banner-SQgrMKGI.js", "/assets/XIcon.svg-Db1GG-xU.js", "/assets/Divider-CX89IqhK.js", "/assets/ColorPicker-C7dZzXJ9.js", "/assets/context-285q3iCf.js", "/assets/index-COdEg8ya.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/app.vip_tier.$id": { "id": "routes/app.vip_tier.$id", "parentId": "routes/app", "path": "vip_tier/:id", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": true, "hasErrorBoundary": false, "module": "/assets/app.vip_tier._id-DiHbCtS7.js", "imports": ["/assets/chunk-LFPYN7LY-aNzqUKFJ.js", "/assets/Page-Bak2VvDu.js", "/assets/Image-D-ONbjpx.js", "/assets/context-285q3iCf.js", "/assets/Layout-BVQtIpaO.js", "/assets/RadioButton-CcuZQGat.js", "/assets/DeleteIcon.svg-DrqWd7wV.js", "/assets/Modal-BVfGg16s.js", "/assets/Select-DC8P3icl.js", "/assets/Divider-CX89IqhK.js", "/assets/Checkbox-D4J3cGmY.js", "/assets/index-COdEg8ya.js", "/assets/context-FQ3VCDHc.js", "/assets/CSSTransition-TFnJAlww.js", "/assets/XIcon.svg-Db1GG-xU.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/app.additional": { "id": "routes/app.additional", "parentId": "routes/app", "path": "additional", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": true, "hasErrorBoundary": false, "module": "/assets/app.additional-CbyOWMSQ.js", "imports": ["/assets/chunk-LFPYN7LY-aNzqUKFJ.js", "/assets/Page-Bak2VvDu.js", "/assets/Modal-BVfGg16s.js", "/assets/FormLayout-D2gdGFo8.js", "/assets/Banner-SQgrMKGI.js", "/assets/Select-DC8P3icl.js", "/assets/Checkbox-D4J3cGmY.js", "/assets/RadioButton-CcuZQGat.js", "/assets/LegacyStack-_d49YG6F.js", "/assets/ProgressBar-DIPmKD7o.js", "/assets/Layout-BVQtIpaO.js", "/assets/context-285q3iCf.js", "/assets/index-COdEg8ya.js", "/assets/context-FQ3VCDHc.js", "/assets/CSSTransition-TFnJAlww.js", "/assets/XIcon.svg-Db1GG-xU.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/app.customers": { "id": "routes/app.customers", "parentId": "routes/app", "path": "customers", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": true, "hasErrorBoundary": false, "module": "/assets/app.customers-D0pwTkP-.js", "imports": ["/assets/chunk-LFPYN7LY-aNzqUKFJ.js", "/assets/context-285q3iCf.js", "/assets/Page-Bak2VvDu.js", "/assets/Checkbox-D4J3cGmY.js", "/assets/LegacyStack-_d49YG6F.js", "/assets/Image-D-ONbjpx.js", "/assets/Select-DC8P3icl.js", "/assets/ProgressBar-DIPmKD7o.js", "/assets/Layout-BVQtIpaO.js", "/assets/index-COdEg8ya.js", "/assets/CSSTransition-TFnJAlww.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/app.referrals": { "id": "routes/app.referrals", "parentId": "routes/app", "path": "referrals", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": true, "hasErrorBoundary": false, "module": "/assets/app.referrals-DOW36WJ5.js", "imports": ["/assets/chunk-LFPYN7LY-aNzqUKFJ.js", "/assets/Page-Bak2VvDu.js", "/assets/ProgressBar-DIPmKD7o.js", "/assets/Layout-BVQtIpaO.js", "/assets/DeleteIcon.svg-DrqWd7wV.js", "/assets/Select-DC8P3icl.js", "/assets/RadioButton-CcuZQGat.js", "/assets/Checkbox-D4J3cGmY.js", "/assets/Modal-BVfGg16s.js", "/assets/Divider-CX89IqhK.js", "/assets/context-285q3iCf.js", "/assets/index-COdEg8ya.js", "/assets/CSSTransition-TFnJAlww.js", "/assets/context-FQ3VCDHc.js", "/assets/XIcon.svg-Db1GG-xU.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/app.translate": { "id": "routes/app.translate", "parentId": "routes/app", "path": "translate", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": true, "hasErrorBoundary": false, "module": "/assets/app.translate-BPBB63AQ.js", "imports": ["/assets/chunk-LFPYN7LY-aNzqUKFJ.js", "/assets/Page-Bak2VvDu.js", "/assets/Layout-BVQtIpaO.js", "/assets/Select-DC8P3icl.js", "/assets/Banner-SQgrMKGI.js", "/assets/FormLayout-D2gdGFo8.js", "/assets/Divider-CX89IqhK.js", "/assets/context-285q3iCf.js", "/assets/index-COdEg8ya.js", "/assets/XIcon.svg-Db1GG-xU.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/app._index": { "id": "routes/app._index", "parentId": "routes/app", "path": void 0, "index": true, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": true, "hasErrorBoundary": false, "module": "/assets/app._index-CH6kBNTq.js", "imports": ["/assets/chunk-LFPYN7LY-aNzqUKFJ.js", "/assets/Page-Bak2VvDu.js", "/assets/Select-DC8P3icl.js", "/assets/Layout-BVQtIpaO.js", "/assets/Divider-CX89IqhK.js", "/assets/context-285q3iCf.js", "/assets/index-COdEg8ya.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "preview-extension": { "id": "preview-extension", "parentId": "root", "path": "extensions", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasDefaultExport": true, "hasErrorBoundary": false, "module": "/assets/app._index-CH6kBNTq.js", "imports": ["/assets/chunk-LFPYN7LY-aNzqUKFJ.js", "/assets/Page-Bak2VvDu.js", "/assets/Select-DC8P3icl.js", "/assets/Layout-BVQtIpaO.js", "/assets/Divider-CX89IqhK.js", "/assets/context-285q3iCf.js", "/assets/index-COdEg8ya.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 } }, "url": "/assets/manifest-efa0f9e0.js", "version": "efa0f9e0", "sri": void 0 };
const assetsBuildDirectory = "build\\client";
const basename = "/";
const future = { "unstable_optimizeDeps": false, "unstable_subResourceIntegrity": false, "unstable_trailingSlashAwareDataRequests": false, "unstable_previewServerPrerendering": false, "v8_middleware": false, "v8_splitRouteModules": false, "v8_viteEnvironmentApi": false };
const ssr = true;
const isSpaMode = false;
const prerender = [];
const routeDiscovery = { "mode": "lazy", "manifestPath": "/__manifest" };
const publicPath = "/";
const entry = { module: entryServer };
const routes = {
  "root": {
    id: "root",
    parentId: void 0,
    path: "",
    index: void 0,
    caseSensitive: void 0,
    module: route0
  },
  "routes/api.customer.$customerId.birthday": {
    id: "routes/api.customer.$customerId.birthday",
    parentId: "root",
    path: "api/customer/:customerId/birthday",
    index: void 0,
    caseSensitive: void 0,
    module: route1
  },
  "routes/api.customer.$customerId.points": {
    id: "routes/api.customer.$customerId.points",
    parentId: "root",
    path: "api/customer/:customerId/points",
    index: void 0,
    caseSensitive: void 0,
    module: route2
  },
  "routes/webhooks.app.scopes_update": {
    id: "routes/webhooks.app.scopes_update",
    parentId: "root",
    path: "webhooks/app/scopes_update",
    index: void 0,
    caseSensitive: void 0,
    module: route3
  },
  "routes/api.activity.$customerId": {
    id: "routes/api.activity.$customerId",
    parentId: "root",
    path: "api/activity/:customerId",
    index: void 0,
    caseSensitive: void 0,
    module: route4
  },
  "routes/webhooks.app.uninstalled": {
    id: "routes/webhooks.app.uninstalled",
    parentId: "root",
    path: "webhooks/app/uninstalled",
    index: void 0,
    caseSensitive: void 0,
    module: route5
  },
  "routes/api.redeem": {
    id: "routes/api.redeem",
    parentId: "root",
    path: "api/redeem",
    index: void 0,
    caseSensitive: void 0,
    module: route6
  },
  "routes/auth.login": {
    id: "routes/auth.login",
    parentId: "root",
    path: "auth/login",
    index: void 0,
    caseSensitive: void 0,
    module: route7
  },
  "routes/api.earn": {
    id: "routes/api.earn",
    parentId: "root",
    path: "api/earn",
    index: void 0,
    caseSensitive: void 0,
    module: route8
  },
  "routes/auth.$": {
    id: "routes/auth.$",
    parentId: "root",
    path: "auth/*",
    index: void 0,
    caseSensitive: void 0,
    module: route9
  },
  "routes/_index": {
    id: "routes/_index",
    parentId: "root",
    path: void 0,
    index: true,
    caseSensitive: void 0,
    module: route10
  },
  "routes/app": {
    id: "routes/app",
    parentId: "root",
    path: "app",
    index: void 0,
    caseSensitive: void 0,
    module: route11
  },
  "routes/app.customize_storefront": {
    id: "routes/app.customize_storefront",
    parentId: "routes/app",
    path: "customize_storefront",
    index: void 0,
    caseSensitive: void 0,
    module: route12
  },
  "routes/app.product_earning": {
    id: "routes/app.product_earning",
    parentId: "routes/app",
    path: "product_earning",
    index: void 0,
    caseSensitive: void 0,
    module: route13
  },
  "routes/app.vip_tier._index": {
    id: "routes/app.vip_tier._index",
    parentId: "routes/app",
    path: "vip_tier",
    index: true,
    caseSensitive: void 0,
    module: route14
  },
  "routes/app.dedicated_page": {
    id: "routes/app.dedicated_page",
    parentId: "routes/app",
    path: "dedicated_page",
    index: void 0,
    caseSensitive: void 0,
    module: route15
  },
  "routes/app.general_style": {
    id: "routes/app.general_style",
    parentId: "routes/app",
    path: "general_style",
    index: void 0,
    caseSensitive: void 0,
    module: route16
  },
  "routes/app.cart_loyalty": {
    id: "routes/app.cart_loyalty",
    parentId: "routes/app",
    path: "cart_loyalty",
    index: void 0,
    caseSensitive: void 0,
    module: route17
  },
  "routes/app.vip_tier.$id": {
    id: "routes/app.vip_tier.$id",
    parentId: "routes/app",
    path: "vip_tier/:id",
    index: void 0,
    caseSensitive: void 0,
    module: route18
  },
  "routes/app.additional": {
    id: "routes/app.additional",
    parentId: "routes/app",
    path: "additional",
    index: void 0,
    caseSensitive: void 0,
    module: route19
  },
  "routes/app.customers": {
    id: "routes/app.customers",
    parentId: "routes/app",
    path: "customers",
    index: void 0,
    caseSensitive: void 0,
    module: route20
  },
  "routes/app.referrals": {
    id: "routes/app.referrals",
    parentId: "routes/app",
    path: "referrals",
    index: void 0,
    caseSensitive: void 0,
    module: route21
  },
  "routes/app.translate": {
    id: "routes/app.translate",
    parentId: "routes/app",
    path: "translate",
    index: void 0,
    caseSensitive: void 0,
    module: route22
  },
  "routes/app._index": {
    id: "routes/app._index",
    parentId: "routes/app",
    path: void 0,
    index: true,
    caseSensitive: void 0,
    module: route24
  },
  "preview-extension": {
    id: "preview-extension",
    parentId: "root",
    path: "extensions",
    index: void 0,
    caseSensitive: void 0,
    module: route24
  }
};
const allowedActionOrigins = false;
export {
  allowedActionOrigins,
  serverManifest as assets,
  assetsBuildDirectory,
  basename,
  entry,
  future,
  isSpaMode,
  prerender,
  publicPath,
  routeDiscovery,
  routes,
  ssr
};
