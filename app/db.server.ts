import { createRequire } from "module";

const require = createRequire(import.meta.url);

// 因为项目是 "type": "module", React Router 打包也是 ESM 模式
// 而 Prisma 自定义生成的代码中包含 CJS 代码，用动态导入或 import * as 会在打包时引起上下文丢失或 exports undefined 错误。
// 使用 createRequire 并在全局单例中直接 require 是最兼容 SSR 打包和 ESM 运行时的方式：

let PrismaClient: any;

try {
  PrismaClient = require("./prisma-client2").PrismaClient;
} catch (e) {
  // 如果在生产构建后的路径结构变化导致相对路径找不到，尝试从打包后的上下文回退查找
  PrismaClient = require("../../app/prisma-client2").PrismaClient;
}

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
