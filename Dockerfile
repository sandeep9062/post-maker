# syntax=docker/dockerfile:1

# ------------------------------------------------------------
# Stage 1: Install dependencies + generate Prisma client
# ------------------------------------------------------------
FROM node:20-alpine AS deps
RUN apk add --no-cache libc6-compat openssl
WORKDIR /app

# Install dependencies (package.json + lock first for layer caching)
COPY package.json package-lock.json* ./
RUN npm install --no-audit --no-fund

# Generate Prisma client (runs regardless of install-script allowLists)
COPY prisma ./prisma
RUN npx prisma generate

# ------------------------------------------------------------
# Stage 2: Build the Next.js application
# ------------------------------------------------------------
FROM node:20-alpine AS builder
WORKDIR /app
ENV NODE_ENV=production

# Copy node_modules from deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build (runs prisma generate again to be safe, then next build)
RUN npm run build

# ------------------------------------------------------------
# Stage 3: Production runner (standalone output)
# ------------------------------------------------------------
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Create a non-root user
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Leverage standalone output for a minimal production image
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
