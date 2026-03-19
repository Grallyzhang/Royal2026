import { createRequire } from "module";

const require = createRequire(import.meta.url);
const { PrismaClient } = require("./prisma-client2");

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
