# Railway-friendly Dockerfile for the API service
FROM node:20-alpine AS base

WORKDIR /app

RUN corepack enable

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY packages ./packages
COPY apps/api ./apps/api

RUN pnpm install --frozen-lockfile

RUN pnpm --filter @bricabroc/env build
RUN pnpm --filter @bricabroc/api build

EXPOSE 3001

CMD ["pnpm", "--filter", "@bricabroc/api", "start"]
