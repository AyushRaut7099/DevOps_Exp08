# ================================================
# Backend Container - Dockerfile
# Node.js Express API Server
# ================================================

# Use official Node.js image
FROM node:18-alpine

# Set working directory inside container
WORKDIR /app

# Copy package.json first (for better caching)
COPY package.json .

# Install dependencies
RUN npm install

# Copy rest of backend files
COPY . .

# Expose port 3000
EXPOSE 3000

# Start the server
CMD ["node", "server.js"]
