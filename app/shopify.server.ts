import "@shopify/shopify-app-react-router/adapters/node";
import {
  ApiVersion,
  AppDistribution,
  shopifyApp,
} from "@shopify/shopify-app-react-router/server";
import { PrismaSessionStorage } from "@shopify/shopify-app-session-storage-prisma";
import { getConfiguredAppUrl } from "../config/app-url.js";
import prisma from "./db.server";

const scopes = process.env.SCOPES?.split(",") || [];
if (!scopes.includes("read_customers")) scopes.push("read_customers");
if (!scopes.includes("read_orders")) scopes.push("read_orders");
if (!scopes.includes("read_locales")) scopes.push("read_locales");
if (!scopes.includes("write_discounts")) scopes.push("write_discounts");
if (!scopes.includes("write_files")) scopes.push("write_files");
if (!scopes.includes("read_files")) scopes.push("read_files");

const appUrl = getConfiguredAppUrl();

const shopify = shopifyApp({
  apiKey: process.env.SHOPIFY_API_KEY,
  apiSecretKey: process.env.SHOPIFY_API_SECRET || "",
  apiVersion: ApiVersion.October25,
  scopes,
  appUrl,
  authPathPrefix: "/auth",
  sessionStorage: new PrismaSessionStorage(prisma as any),
  distribution: AppDistribution.AppStore,
  future: {
    expiringOfflineAccessTokens: true,
  },
  ...(process.env.SHOP_CUSTOM_DOMAIN
    ? { customShopDomains: [process.env.SHOP_CUSTOM_DOMAIN] }
    : {}),
});

export default shopify;
export const apiVersion = ApiVersion.October25;
export const addDocumentResponseHeaders = shopify.addDocumentResponseHeaders;
export const authenticate = shopify.authenticate;
export const unauthenticated = shopify.unauthenticated;
export const login = shopify.login;
export const registerWebhooks = shopify.registerWebhooks;
export const sessionStorage = shopify.sessionStorage;
