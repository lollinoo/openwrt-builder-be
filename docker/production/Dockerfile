# ======================
# Build Stage
# ======================
FROM node:20-alpine AS builder

WORKDIR /usr/src/backend-app

# Copy package files
COPY package*.json ./

# Install all dependencies (including devDependencies for building)
RUN npm ci

# Copy source code
COPY . .

# Build TypeScript
RUN npm run start:compile

# Prune dev dependencies
RUN npm prune --production && npm cache clean --force

# ======================
# Production Stage
# ======================
FROM node:20-alpine AS production

# Add wget for health checks
RUN apk add --no-cache wget

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S backend -u 1001 -G nodejs

# Setting Up Working Directory
WORKDIR /usr/src/backend-app

# Copy production node_modules from builder
COPY --from=builder --chown=backend:nodejs /usr/src/backend-app/node_modules ./node_modules

# Copy compiled code from builder
COPY --from=builder --chown=backend:nodejs /usr/src/backend-app/dist ./dist

# Copy package.json for reference
COPY --from=builder --chown=backend:nodejs /usr/src/backend-app/package*.json ./

# Switch to non-root user
USER backend

# Exposing Port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/api/v1/health || exit 1

# Start Application
CMD ["npm", "run", "start:prod"]