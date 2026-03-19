import { createRequire } from "module";

// 因为 Prisma Client 是通过自定义输出生成的 (output = "../app/prisma-client2")，
// 并且它在底层使用的是 CommonJS 风格的导出 (exports.PrismaClient = PrismaClient)。
// Vite 在处理 SSR 构建时，如果直接用 import { PrismaClient } 会因为 ESM/CJS 互操作问题报错 "is not exported"。
// 为了在 Vite/React-Router 构建中同时兼容本地开发和云端构建，我们采用动态导入并指定绝对路径或保持标准的 require 方式。
// 我们在生产环境构建后，通过修改 package.json 中的依赖或者直接用默认的 @prisma/client 是最稳妥的，但既然你配置了自定义输出，我们用下面的方式修复打包：

import * as PrismaClientPkg from "./prisma-client2/index.js";
const { PrismaClient } = PrismaClientPkg as any;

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
