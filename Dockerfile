# Stage 1: Angular dev environment
FROM node:20.11.0 AS build

# Set working directory inside container
WORKDIR /app

# 1. Copy only the package manifests first for better caching
COPY package*.json ./


# 3. Install dependencies
#    --legacy-peer-deps can help if peer-dep conflicts appear
RUN npm install 

RUN npm install -g @angular/cli

# 4. Copy the rest of the source code
COPY . .

RUN ng build --configuration=production
# 5. Expose Angular dev server port


# 6. Start Angular dev server (host 0.0.0.0 so container is reachable)
CMD ["ng", "serve",  "--host", "0.0.0.0"]
