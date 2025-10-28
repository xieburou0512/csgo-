# ---- Builder ----
# 使用标准的 Node.js 镜像作为构建器，以加快原生依赖的安装速度
FROM node:20 AS builder
WORKDIR /app

# 定义构建参数
ARG NODE_ENV=production
ARG BRANCH=master

# 设置环境变量
ENV NODE_ENV=${NODE_ENV}
ENV BRANCH=${BRANCH}

# 复制 package.json 和锁文件
COPY package.json package-lock.json* ./

# 安装所有依赖，包括 devDependencies
RUN npm install

# 复制所有项目文件
# 这包含了 src, public, next.config.mjs, tsconfig.json 等所有构建所需的文件
COPY . .

# 根据环境运行不同的构建命令
RUN if [ "$NODE_ENV" = "test" ]; then \
        npm run build:test; \
    else \
        npm run build; \
    fi

# ---- Runner ----
# 使用轻量的 Node.js 镜像作为运行环境
FROM node:20-alpine AS runner
WORKDIR /app

# 继承构建参数到运行阶段
ARG NODE_ENV=production
ARG BRANCH=master

# 设置运行时环境变量
ENV NODE_ENV=${NODE_ENV}
ENV BRANCH=${BRANCH}

# 安装 pm2
RUN npm install -g pm2

# 从构建器阶段复制必要的文件
COPY --from=builder /app/.next/standalone .
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/ecosystem.config.js .

# 暴露端口
EXPOSE 3000

# 启动应用
CMD ["pm2-runtime", "start", "ecosystem.config.js"] 