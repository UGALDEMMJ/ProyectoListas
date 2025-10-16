FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./

# Dev (hot-reload)
FROM base AS dev
RUN npm install
COPY . .
EXPOSE 4000
CMD ["npm","run","dev"]

# Build (tsc)
FROM base AS build
RUN npm ci
COPY . .
RUN npm run build

# Prod (runtime)
FROM node:20-alpine AS prod
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
EXPOSE 4000
CMD ["node","dist/index.js"]
