# syntax=docker/dockerfile:1
# Production image, built by Dokploy for staging and production.
# Vite+ installs and builds; Node's own image runs. `vp run check` fails when a version differs from package.json.

FROM ghcr.io/voidzero-dev/vite-plus:1.12.0 AS build
COPY --chown=vp:vp package.json bun.lock ./
# No lifecycle scripts: `prepare` installs git hooks
RUN vp install --frozen-lockfile --ignore-scripts
COPY --chown=vp:vp . .
RUN vp build

FROM node:26.13.1-slim
WORKDIR /app
ENV NODE_ENV=production PORT=3000 PLAYED_QUESTIONS_FILE=/data/played-questions.json
# The server bundle is self-contained
COPY --from=build /app/.output ./.output
# A new volume on /data takes this owner
RUN mkdir /data && chown node:node /data
USER node
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
