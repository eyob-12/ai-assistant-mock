# Use an official Node.js runtime as a parent image
FROM node:18

# Set the working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# ---- THE FIX ----
# Copy the Prisma schema BEFORE running npm install.
# This ensures that the `postinstall` script (which runs `prisma generate`)
# can find the schema file inside the container.
COPY prisma ./prisma/

# Install application dependencies, which now includes running `prisma generate`
RUN npm install

# Copy the rest of the application's source code
COPY . .

# Your app binds to port 5000, so expose it
EXPOSE 5000

# Command to run the application
CMD ["npm", "start"]
