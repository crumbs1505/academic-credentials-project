# Use an official Node.js runtime as a parent image.
# Using alpine for a smaller image size.
FROM node:20-alpine

# Set the working directory in the container
WORKDIR /usr/src/app

# Download and unzip circuits. This is done in a single RUN command to keep the image layer small.
RUN apk add --no-cache --virtual .build-deps curl unzip && \
    curl -L https://circuits.privado.id/latest.zip -o circuits.zip && \
    unzip -o circuits.zip -d circuits && \
    rm circuits.zip && \
    apk del .build-deps

# Copy package.json and package-lock.json (or yarn.lock, etc.)
COPY package*.json ./

# Install application dependencies
RUN npm install

# Copy the rest of your application's source code
COPY . .

# Your application is in TypeScript, so it needs to be compiled.
# This command assumes you have a "build" script in your package.json,
# e.g., "build": "tsc"
RUN npm run build
# Your app runs on port 3000
EXPOSE 3000

# Define the command to run your application
CMD [ "npm", "run", "start" ]