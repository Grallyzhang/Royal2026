import { type RouteConfig, route } from "@react-router/dev/routes";
import { flatRoutes } from "@react-router/fs-routes";

export default [
  ...await flatRoutes(),
  route("extensions", "routes/app._index.tsx", { id: "preview-extension" }) // Add a unique ID
] satisfies RouteConfig;
