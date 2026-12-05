# syntax=docker/dockerfile:1

# ---- Étape 1 : construction des fichiers statiques (Node, jeté après) ----
FROM node:22-alpine AS build
WORKDIR /app
# package*.json d'abord : la couche « npm ci » reste en cache tant que les dépendances ne changent pas.
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---- Étape 2 : service par Nginx (non root, port 8080) ----
FROM nginxinc/nginx-unprivileged:alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080