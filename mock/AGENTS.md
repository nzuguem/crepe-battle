# AGENTS.md : mock/

Conventions générales : [`../AGENTS.md`](../AGENTS.md). Détails : [`README.md`](README.md).

Mock de l'API GraphQL (GraphQL Yoga), en TypeScript exécuté **directement par Node 24** (sans build). Il sert `../contracts/schema.graphql` **sans copie**, avec des données de démo en mémoire.

## Commandes

Depuis la racine : `mise //mock:start` · `docker compose up mock`.
Depuis `mock/` :

- `npm run dev` : lance avec rechargement
- `npm test` : tests des 9 opérations de démo et des erreurs
- `npm run typecheck` : vérifie les types

## Règles

- Le contrat change ? Mets à jour `resolvers.ts`, `data.ts` et `app.test.ts` **dans la même PR** que `contracts/`.
- Lance `npm test` et `npm run typecheck` avant de proposer une PR.
