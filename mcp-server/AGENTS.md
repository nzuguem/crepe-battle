# AGENTS.md : mcp-server/

Conventions générales : [`../AGENTS.md`](../AGENTS.md). Détails : [`README.md`](README.md).

Serveur MCP en **Streamable HTTP** : chaque tool appelle une opération de l'API GraphQL (URL dans `GRAPHQL_URL`, le mock en attendant l'API).

## Contrats

- `../contracts/mcp-tools.md` (catalogue des tools)
- `../contracts/schema.graphql` (appels GraphQL)

## Technologies et commandes

*À compléter* : ADR [#16](https://github.com/nzuguem/crepe-battle/issues/16) ; Fondations [#23](https://github.com/nzuguem/crepe-battle/issues/23).

Tant que l'ADR n'est pas mergé, **ne choisis pas** la techno à sa place. Une fois la brique initialisée, complète cette section (commandes de lancement, tests, variables d'environnement) avec les tasks du `mise.toml` de la brique.
