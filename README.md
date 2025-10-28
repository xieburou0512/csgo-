This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

   npm install
   npm run build 
   
   # 进入standalone目录
   cd .next/standalone
   # 确保.next/static目录存在
   mkdir -p .next/static
   cp -r ../static .next/
   # 启动应用 
   复制ecosystem.config.js到standalone目录下

   pm2 start ecosystem.config.js