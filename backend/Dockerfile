# stage 1: install production packages only
FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

# stage 2: the final small image
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY . .
EXPOSE 4000
# create tables, add default users, then start the server
CMD ["sh", "-c", "npm run migrate && npm run seed && npm start"]
