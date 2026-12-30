FROM node:20-alpine AS b
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
FROM node:20-alpine
WORKDIR /app
COPY --from=b /app/.next ./.next
COPY --from=b /app/node_modules ./node_modules
COPY --from=b /app/package.json ./
EXPOSE 3000
CMD ["npm","start"]
