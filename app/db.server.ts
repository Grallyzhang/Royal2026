import { createRequire } from "module";

// Because of how Vite/React Router builds the server file into build/server/index.js
// but we want to require from the app directory, we should use a normal import or relative path that works after build.
// When importing generated client, it's safer to use the standard approach or a direct import
import { PrismaClient } from "../app/prisma-client2/index.js";

declare global {
  // eslint-disable-next-line no-var
  var prismaGlobal_v2: any;
}

if (process.env.NODE_ENV !== "production") {
  if (!global.prismaGlobal_v2) {
    global.prismaGlobal_v2 = new PrismaClient();
  }
}

const prisma = global.prismaGlobal_v2 ?? new PrismaClient();

export default prisma;
