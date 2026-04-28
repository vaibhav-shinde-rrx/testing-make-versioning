# Stage 0, "build-stage", based on Bun, to build and compile the frontend
FROM oven/bun:1 AS build-stage

WORKDIR /app

COPY package.json bun.lock /app/

COPY frontend/package.json /app/frontend/

# Install from workspace root (matches bun.lock). High default concurrency + slow links
# yields corrupt tarballs and IntegrityCheckFailed; see oven-sh/bun#17793 / #18864.
RUN bun install --network-concurrency=4 \
    || (sleep 20 && bun install --network-concurrency=4) \
    || (sleep 40 && bun install --network-concurrency=4)

COPY ./frontend /app/frontend
ARG VITE_API_URL

WORKDIR /app/frontend
RUN bun run build


# Stage 1, based on Nginx, to have only the compiled app, ready for production with Nginx
FROM nginx:1

COPY --from=build-stage /app/frontend/dist/ /usr/share/nginx/html

COPY ./frontend/nginx.conf /etc/nginx/conf.d/default.conf
COPY ./frontend/nginx-backend-not-found.conf /etc/nginx/extra-conf.d/backend-not-found.conf
