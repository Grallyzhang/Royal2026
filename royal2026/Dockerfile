FROM node:20-alpine
RUN apk add --no-cache openssl

EXPOSE 3000

# 强制设定工作目录为 /app（容器的根）
WORKDIR /app

ENV NODE_ENV=production

# 先拷贝 package.json
COPY package.json package-lock.json* ./

# 安装依赖
RUN npm ci --omit=dev && npm cache clean --force

# 拷贝所有源代码
COPY . .

# 构建项目
RUN npm run build

# 明确在 /app 目录下执行 npm run docker-start
CMD ["sh", "-c", "cd /app && npm run docker-start --workspaces=false"]

