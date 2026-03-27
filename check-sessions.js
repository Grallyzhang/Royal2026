import { PrismaClient } from './app/prisma-client2/index.js';
const prisma = new PrismaClient();
prisma.session.findMany().then(sessions => {
  console.log("Sessions:", sessions.length);
  console.log(sessions.map(s => ({ shop: s.shop, isOnline: s.isOnline })));
}).catch(console.error).finally(() => prisma.$disconnect());
