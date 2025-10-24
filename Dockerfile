# Build stage with slim Bun image
FROM oven/bun:1-slim AS build-stage

WORKDIR /app

## Install necessary system dependencies (if needed for your build)
#RUN apt-get update && apt-get install -y \
#    git \
#    && rm -rf /var/lib/apt/lists/*

# Copy source code
COPY . .

# Install dependencies using Bun
RUN bun install

# Build the app
RUN bun run build:prod

# Production stage
FROM nginx:stable-alpine AS production-stage

# Copy built application
COPY --from=build-stage /app/dist /usr/share/nginx/html

# Copy custom nginx config
COPY nginx.conf /etc/nginx/nginx.conf

# Expose port 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]