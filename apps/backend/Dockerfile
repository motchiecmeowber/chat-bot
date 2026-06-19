FROM node:22-alpine AS builder
RUN corepack enable pnpm
WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/backend ./apps/backend/

RUN pnpm config set strict-dep-builds false
RUN pnpm install --frozen-lockfile
WORKDIR /app/apps/backend
RUN pnpm dlx prisma generate


FROM node:22-alpine AS runner
RUN corepack enable pnpm
WORKDIR /app

COPY --from=builder /app /app

WORKDIR /app/apps/backend

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["pnpm", "start"]