# Stage 1: Build the Vite React application
FROM node:22-alpine AS builder

WORKDIR /app

# Copy package manifests first for better layer caching
COPY package.json bun.lock* package-lock.json* ./

# Install dependencies (supports both npm lockfile and package.json-only installs)
RUN if [ -f package-lock.json ]; then \
      npm ci; \
    else \
      npm install --no-audit --no-fund; \
    fi

# Copy application source
COPY . .

# Build production bundle into /app/dist
RUN npm run build

# Stage 2: Serve static bundle with lightweight Nginx
FROM nginx:1.27-alpine AS runner

# Remove default site configuration
RUN rm /etc/nginx/conf.d/default.conf

# Copy custom SPA Nginx config (listens on port 3000)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built static assets from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose app port
EXPOSE 3000

# Container healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/ >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]
