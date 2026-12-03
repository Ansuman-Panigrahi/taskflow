# Stage 1: Build Angular
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build -- --configuration production

# Stage 2: Serve Angular
FROM nginx:alpine

COPY --from=build /app/dist/taskflow/browser/ /usr/share/nginx/html/

EXPOSE 80