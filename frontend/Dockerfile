FROM node:20-alpine AS builder
WORKDIR /app

# Install dependencies (only production)
COPY package*.json ./
RUN npm ci --only=production

# Copy source code
COPY . .

# Build the Vite app (if a build script exists)
RUN npm run build

# ---- Runtime image ----
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
