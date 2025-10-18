# Step 1: Ubuntu base image
FROM ubuntu:latest

# Install Node.js and npm
RUN apt-get update && \
    apt-get install -y curl && \
    curl -fsSL https://deb.nodesource.com/setup_18.x | bash - && \
    apt-get install -y nodejs && \
    apt-get install -y xdg-utils

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Copy application code
COPY . .

RUN npm install

RUN npm install express

RUN npm run build

# Run your application
CMD ["node", "server.js"]