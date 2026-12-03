# Base stage for building the static files
FROM node:26 AS base
WORKDIR /app

# Use Bun as the package manager and build runner. Node.js stays in the image
# because the build script shells out to `node` (see package.json).
COPY --from=oven/bun:1.4.5 /usr/local/bin/bun /usr/local/bin/bun

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun run build

# Runtime stage for serving the application
FROM nginx:mainline-alpine-slim AS runtime
COPY --from=base /app/dist /usr/share/nginx/html
EXPOSE 80
