# Using Lightweight docker image for node
FROM node:20-alpine AS base

# Add wget for health checks
RUN apk add --no-cache wget

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S backend -u 1001 -G nodejs

# Setting Up Working Directory
WORKDIR /usr/src/backend-app

# Copying Package Files
COPY --chown=backend:nodejs package*.json ./

# Installing Dependencies
RUN npm ci

# Copying Files
COPY --chown=backend:nodejs . .

# Set ownership of workspace
RUN chown -R backend:nodejs /usr/src/backend-app

# Switch to non-root user
USER backend

# Exposing Port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/api/v1/health || exit 1

# Start Application
CMD ["npm", "run", "start:dev"]