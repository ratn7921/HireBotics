FROM node:20-alpine AS builder

WORKDIR /app

# Install production dependencies only
COPY package*.json ./
RUN npm ci --only=production

# Copy application source code
COPY . .

# Expose the port the server will run on (default 3000)
EXPOSE 3000

# Start the Express server
CMD ["node", "index.js"]
