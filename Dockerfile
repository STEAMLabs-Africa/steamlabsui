FROM oven/bun:1 AS build
WORKDIR /app
COPY . .
RUN bun install --frozen-lockfile || bun install
RUN bun run docs

FROM nginx:alpine
COPY --from=build /app/docs-dist /usr/share/nginx/html
EXPOSE 80
