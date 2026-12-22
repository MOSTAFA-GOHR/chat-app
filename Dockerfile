
# Stage 1: Build the React frontend
FROM node:22-bookworm-slim AS frontend-build

WORKDIR /app/front-end

COPY front-end/package*.json ./
RUN npm install

COPY front-end/ ./
ARG VITE_CLERK_PUBLISHABLE_KEY
ENV VITE_CLERK_PUBLISHABLE_KEY=$VITE_CLERK_PUBLISHABLE_KEY

RUN npm run build


# Stage 2: Prepare the backend
FROM node:22-bookworm-slim AS backend

WORKDIR /app/back-end

COPY back-end/package*.json ./
RUN npm install --omit=dev

COPY back-end/ ./

# Copy the frontend production files
COPY --from=frontend-build /app/front-end/dist /app/public

EXPOSE 3000

CMD ["node", "server.js"]
