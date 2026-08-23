# =============================================================================
# Stage 1: production build of the Angular SPA
# =============================================================================
FROM node:20-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Output: dist/alexistrejo-stite/browser
RUN npm run build


# =============================================================================
# Stage 2: Node serves static files over HTTP.
# TLS + reverse proxy are handled by Cloudflare outside this image.
# =============================================================================
FROM node:20-alpine AS runtime

WORKDIR /app

COPY server.mjs ./server.mjs

COPY --from=build /app/dist/alexistrejo-stite/browser ./dist

ENV PORT=4000

EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:4000/ > /dev/null || exit 1

CMD ["node", "server.mjs"]
