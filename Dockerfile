# Use lightweight Node.js image
FROM node:20-bullseye

# Set working directory
WORKDIR /server

# Copy dependency manifests first
COPY package*.json ./

# Install all dependencies (remove --omit=dev if mongodb-memory-server is needed)
RUN npm install

# Copy the rest of the app
COPY server/. .

# Expose API port
EXPOSE 3001

# Start app
CMD ["node", "index.js"]
