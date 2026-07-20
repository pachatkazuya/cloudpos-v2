# syntax=docker/dockerfile:1
# Build from monorepo root: docker build --build-arg SERVICE_NAME=auth-service -f Dockerfile .
FROM node:22-alpine AS builder
ARG SERVICE_NAME
WORKDIR /app

RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
COPY apps/${SERVICE_NAME}/package.json ./apps/${SERVICE_NAME}/package.json
RUN pnpm install --frozen-lockfile

COPY apps/${SERVICE_NAME} ./apps/${SERVICE_NAME}
RUN pnpm --filter ${SERVICE_NAME} run build

FROM node:22-alpine AS runner
ARG SERVICE_NAME
ENV NODE_ENV=production
WORKDIR /app

RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
COPY apps/${SERVICE_NAME}/package.json ./apps/${SERVICE_NAME}/package.json
RUN pnpm install --frozen-lockfile --prod --filter ${SERVICE_NAME}

COPY --from=builder /app/apps/${SERVICE_NAME}/dist ./apps/${SERVICE_NAME}/dist

EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO- http://localhost:3000/health || exit 1

USER node
WORKDIR /app/apps/${SERVICE_NAME}
CMD ["node", "dist/main"]
