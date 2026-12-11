
# Stage 1: Build the Vue frontend
FROM node:24-bookworm-slim AS frontend-build

WORKDIR /app/frontend

COPY frontend/package*.json ./
RUN npm ci

COPY frontend/ ./
RUN npm run build

# Stage 2: Prepare the production backend
FROM node:24-bookworm-slim AS production

ENV NODE_ENV=production

WORKDIR /app/backend

COPY backend/package*.json ./
RUN npm ci --omit=dev

COPY backend/ ./

# Copy the compiled Vue frontend
COPY --from=frontend-build /app/frontend/dist /app/frontend/dist

EXPOSE 5000

USER node

CMD ["node", "server.js"]
