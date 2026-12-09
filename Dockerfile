# Build the static site, then serve the exported files with nginx.
# The site is a Next.js static export (see next.config.ts), so nothing from Node runs in production.

FROM node:24-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
# Public address used for canonical links, the sitemap and share cards. Override when the
# conference has its own domain: fly deploy --build-arg NEXT_PUBLIC_SITE_URL=https://example.org
ARG NEXT_PUBLIC_SITE_URL=https://iconica.fly.dev
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npx next build

FROM nginx:1.29-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 8080
