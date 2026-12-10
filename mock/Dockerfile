# Image du mock GraphQL Crêpe Battle.
# Le contexte de build est la RACINE du dépôt : le mock lit contracts/schema.graphql.
#   docker compose up mock
#   docker build -f mock/Dockerfile .

FROM node:24-alpine

ENV NODE_ENV=production \
    PORT=4000

# Même arborescence que dans le dépôt : /app/mock lit ../contracts/schema.graphql
WORKDIR /app/mock

# Dépendances d'abord, pour garder la couche en cache tant que le lockfile ne change pas.
COPY mock/package.json mock/package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund

COPY contracts/schema.graphql /app/contracts/schema.graphql
COPY mock/ ./

USER node
EXPOSE 4000

# /health est fourni par graphql-yoga.
HEALTHCHECK --interval=10s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- "http://localhost:${PORT}/health" > /dev/null || exit 1

# node directement (pas npm start). Pour un arrêt immédiat sur SIGTERM, lancer avec
# un init en PID 1 : `init: true` dans compose.yml, ou `docker run --init`.
CMD ["node", "server.ts"]
