FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./

# Dev
FROM base AS dev
RUN npm install
COPY . .
EXPOSE 5173
CMD ["npm","run","dev","--","--host","0.0.0.0","--port","5173"]

# Build
FROM base AS build
RUN npm ci
COPY . .
RUN npm run build

# Prod (estático)
FROM node:20-alpine AS prod
WORKDIR /app
COPY --from=build /app/dist ./dist
RUN npm i -g serve
EXPOSE 4173
CMD ["serve","-s","dist","-l","4173"]
