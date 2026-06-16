# Build Stage
# Use --platform=$BUILDPLATFORM to support multi-arch (ARM/x86) automatically
# Node 18 Alpine is lightweight and stable
FROM --platform=$BUILDPLATFORM node:18-alpine AS builder

WORKDIR /app

# Copy package info first to leverage cache
COPY package.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the extension
RUN npm run build

# Production/Distribution Stage
# Since this is a browser extension, we can't "run" it in Docker.
# We use Nginx to serve the build artifacts (dist folder) so the user can verify the output.
FROM nginx:alpine

# Copy the build output from the builder stage to Nginx html directory
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
