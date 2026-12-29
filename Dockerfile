# production image: frontend + backend in one service
# stage 1: build the React app
FROM node:22-alpine AS frontend
WORKDIR /app
COPY frontend/package*.json ./
RUN npm ci
COPY frontend .
RUN npm run build

# stage 2: backend production packages
FROM node:22-alpine AS deps
WORKDIR /app
COPY backend/package*.json ./
RUN npm ci --omit=dev

# stage 3: final image
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY backend .
COPY --from=frontend /app/dist ./public
EXPOSE 4000
CMD ["sh", "-c", "npm run migrate && npm run seed && npm start"]
