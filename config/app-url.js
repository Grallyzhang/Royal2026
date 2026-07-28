import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const PROJECT_ROOT = path.resolve(__dirname, "..");
export const SHOPIFY_APP_TOML_PATH = path.join(PROJECT_ROOT, "shopify.app.toml");

const APPLICATION_URL_PATTERN = /^\s*application_url\s*=\s*"([^"]+)"\s*$/m;

export function normalizeAppUrl(appUrl) {
  return appUrl.replace(/\/+$/, "");
}

export function readAppUrlFromToml(filePath = SHOPIFY_APP_TOML_PATH) {
  const contents = fs.readFileSync(filePath, "utf8");
  const match = contents.match(APPLICATION_URL_PATTERN);

  if (!match?.[1]) {
    throw new Error(`Unable to find application_url in ${filePath}`);
  }

  return normalizeAppUrl(match[1]);
}

export function getConfiguredAppUrl() {
  const envAppUrl = process.env.SHOPIFY_APP_URL || process.env.HOST;
  return normalizeAppUrl(envAppUrl || readAppUrlFromToml());
}

export function getConfiguredAppHost() {
  return new URL(getConfiguredAppUrl()).hostname;
}

export function getConfiguredAuthRedirectUrl() {
  return `${getConfiguredAppUrl()}/api/auth`;
}
